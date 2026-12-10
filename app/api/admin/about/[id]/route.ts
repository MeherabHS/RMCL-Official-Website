/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { isAuthenticated } from '@/lib/auth'
import { revalidatePath } from 'next/cache'
import { refreshSite } from '@/lib/cms-revalidate'
import { CMS_TAGS } from '@/lib/cms-data'
import { updateAboutItemSchema } from '@/lib/validations'
import { verifyCsrf } from '@/lib/security'

export const dynamic = 'force-dynamic'

const db = prisma as any

/**
 * Bust all caches related to the About section.
 * revalidatePath('/', 'layout') invalidates both the page-level ISR cache
 * AND all unstable_cache entries under the root layout in Next.js 16.
 */
function bustAboutCache(slug?: string) {
  refreshSite(CMS_TAGS.about)
  if (slug) revalidatePath(`/about/${slug}`, 'page')
}

// PUT update about item
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!db) {
    return NextResponse.json({ error: 'Service unavailable.' }, { status: 503 })
  }

  if (!verifyCsrf(request)) {
    return NextResponse.json({ error: 'Forbidden.' }, { status: 403 })
  }

  const authed = await isAuthenticated()
  if (!authed) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const { id } = await params
    const body = await request.json()

    // Validate input
    const parsed = updateAboutItemSchema.safeParse(body)
    if (!parsed.success) {
      const firstError = parsed.error.issues[0]?.message || 'Invalid input.'
      return NextResponse.json({ error: firstError }, { status: 400 })
    }

    const { title, description, image, slug, order, published } = parsed.data

    const existing = await db.aboutItem.findUnique({ where: { id } })
    if (!existing) {
      return NextResponse.json({ error: 'Item not found.' }, { status: 404 })
    }

    // Check slug uniqueness if changed
    if (slug && slug !== existing.slug) {
      const slugExists = await db.aboutItem.findUnique({ where: { slug } })
      if (slugExists) {
        return NextResponse.json({ error: 'Slug already in use.' }, { status: 409 })
      }
    }

    const item = await db.aboutItem.update({
      where: { id },
      data: {
        ...(title !== undefined && { title }),
        ...(description !== undefined && { description }),
        ...(image !== undefined && { image }),
        ...(slug !== undefined && { slug }),
        ...(order !== undefined && { order }),
        ...(published !== undefined && { published }),
      },
    })

    // Bust page ISR cache + unstable_cache entries immediately
    bustAboutCache(item.slug)
    // Also bust old slug path if it changed
    if (existing.slug !== item.slug) {
      revalidatePath(`/about/${existing.slug}`, 'page')
    }

    return NextResponse.json(item)
  } catch {
    return NextResponse.json({ error: 'Failed to update item.' }, { status: 500 })
  }
}

// DELETE about item
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!db) {
    return NextResponse.json({ error: 'Service unavailable.' }, { status: 503 })
  }

  if (!verifyCsrf(request)) {
    return NextResponse.json({ error: 'Forbidden.' }, { status: 403 })
  }

  const authed = await isAuthenticated()
  if (!authed) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const { id } = await params
    const existing = await db.aboutItem.findUnique({ where: { id } })
    if (!existing) {
      return NextResponse.json({ error: 'Item not found.' }, { status: 404 })
    }

    await db.aboutItem.delete({ where: { id } })

    // Bust page ISR cache + unstable_cache entries immediately
    bustAboutCache(existing.slug)

    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: 'Failed to delete item.' }, { status: 500 })
  }
}
