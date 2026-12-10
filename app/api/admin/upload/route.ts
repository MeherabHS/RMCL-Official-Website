import { NextRequest, NextResponse } from 'next/server'
import { writeFile, mkdir } from 'fs/promises'
import path from 'path'
import crypto from 'crypto'
import { isAuthenticated } from '@/lib/auth'
import { verifyCsrf } from '@/lib/security'

// Strict allowlist of MIME types and extensions
const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'application/pdf',
])

const ALLOWED_EXTENSIONS = new Set(['jpg', 'jpeg', 'png', 'webp', 'pdf'])

// Each MIME type must arrive with a matching extension (no image MIME on a .pdf, etc.)
const EXTENSIONS_FOR_MIME: Record<string, string[]> = {
  'image/jpeg': ['jpg', 'jpeg'],
  'image/png': ['png'],
  'image/webp': ['webp'],
  'application/pdf': ['pdf'],
}

// Explicitly blocked types (even if MIME is spoofed)
const BLOCKED_EXTENSIONS = new Set([
  'svg', 'svgz', 'html', 'htm', 'js', 'mjs', 'ts', 'jsx', 'tsx',
  'php', 'py', 'rb', 'sh', 'bat', 'cmd', 'exe', 'dll', 'so',
  'xml', 'xhtml', 'css', 'json',
])

const MAX_SIZE = 5 * 1024 * 1024 // 5MB images
const MAX_PDF_SIZE = 10 * 1024 * 1024 // 10MB PDFs (nginx client_max_body_size is 10M)
const UPLOAD_DIR = path.join(process.cwd(), 'public', 'uploads')

// Magic bytes for file type validation
const MAGIC_BYTES: Record<string, number[]> = {
  'image/jpeg': [0xFF, 0xD8, 0xFF],
  'image/png': [0x89, 0x50, 0x4E, 0x47],
  'image/webp': [0x52, 0x49, 0x46, 0x46], // RIFF header
  'application/pdf': [0x25, 0x50, 0x44, 0x46], // %PDF
}

function validateMagicBytes(buffer: ArrayBuffer, mimeType: string): boolean {
  const expected = MAGIC_BYTES[mimeType]
  if (!expected) return false
  const bytes = new Uint8Array(buffer)
  if (bytes.length < expected.length) return false
  return expected.every((byte, i) => bytes[i] === byte)
}

function sanitizeFilename(filename: string): string {
  // Strip path separators and dangerous characters
  return filename
    .replace(/[/\\:*?"<>|]/g, '')
    .replace(/\.\./g, '')
    .replace(/^\./, '')
    .trim()
}

export async function POST(request: NextRequest) {
  // CSRF check
  if (!verifyCsrf(request)) {
    return NextResponse.json({ error: 'Forbidden.' }, { status: 403 })
  }

  const authed = await isAuthenticated()
  if (!authed) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const formData = await request.formData()
    const file = formData.get('file') as File | null

    if (!file) {
      return NextResponse.json({ error: 'No file provided.' }, { status: 400 })
    }

    // Validate MIME type
    if (!ALLOWED_MIME_TYPES.has(file.type)) {
      return NextResponse.json(
        { error: 'Invalid file type. Allowed: jpg, jpeg, png, webp, pdf.' },
        { status: 400 }
      )
    }

    // Validate file size
    const isPdf = file.type === 'application/pdf'
    if (file.size > (isPdf ? MAX_PDF_SIZE : MAX_SIZE)) {
      return NextResponse.json(
        { error: isPdf ? 'File too large. Maximum 10MB for PDFs.' : 'File too large. Maximum 5MB for images.' },
        { status: 400 }
      )
    }

    // Validate extension
    const sanitizedName = sanitizeFilename(file.name)
    const ext = sanitizedName.split('.').pop()?.toLowerCase() || ''
    if (!ALLOWED_EXTENSIONS.has(ext) || !EXTENSIONS_FOR_MIME[file.type]?.includes(ext)) {
      return NextResponse.json(
        { error: 'Invalid file extension.' },
        { status: 400 }
      )
    }

    // Block dangerous extensions
    if (BLOCKED_EXTENSIONS.has(ext)) {
      return NextResponse.json(
        { error: 'File type not allowed.' },
        { status: 400 }
      )
    }

    // Read file bytes
    const bytes = await file.arrayBuffer()

    // Validate magic bytes (file signature)
    if (!validateMagicBytes(bytes, file.type)) {
      return NextResponse.json(
        { error: 'File content does not match declared type.' },
        { status: 400 }
      )
    }

    // Ensure upload directory exists
    await mkdir(UPLOAD_DIR, { recursive: true })

    // Generate unique filename (never trust original filename)
    const uniqueName = `${Date.now()}-${crypto.randomBytes(12).toString('hex')}.${ext}`
    const filePath = path.join(UPLOAD_DIR, uniqueName)

    // Ensure the resolved path is within UPLOAD_DIR (path traversal protection)
    const resolvedPath = path.resolve(filePath)
    if (!resolvedPath.startsWith(path.resolve(UPLOAD_DIR))) {
      return NextResponse.json(
        { error: 'Invalid file path.' },
        { status: 400 }
      )
    }

    // Write file
    await writeFile(filePath, Buffer.from(bytes))

    // Return public path (relative only, never absolute)
    const publicPath = `/uploads/${uniqueName}`

    return NextResponse.json({ path: publicPath, filename: uniqueName })
  } catch {
    return NextResponse.json({ error: 'Upload failed.' }, { status: 500 })
  }
}
