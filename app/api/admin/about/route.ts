/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { isAuthenticated } from '@/lib/auth'
import { generateSlug } from '@/lib/slug'
import { revalidatePath } from 'next/cache'
import { refreshSite } from '@/lib/cms-revalidate'
import { CMS_TAGS } from '@/lib/cms-data'
import { createAboutItemSchema } from '@/lib/validations'
import { verifyCsrf } from '@/lib/security'

export const dynamic = 'force-dynamic'

const db = prisma as any

/** Set the about_initialized flag so public site uses DB data exclusively. */
async function markAboutInitialized() {
  try {
    await db.cmsSetting.upsert({
      where: { key: 'about_initialized' },
      update: { value: 'true' },
      create: { key: 'about_initialized', value: 'true' },
    })
  } catch {
    // non-fatal
  }
}

/**
 * Bust all caches related to the About section.
 * revalidatePath('/', 'layout') invalidates both the page-level ISR cache
 * AND all unstable_cache entries under the root layout in Next.js 16.
 */
function bustAboutCache() {
  refreshSite(CMS_TAGS.about)
}

// GET all about items — admin gets all (published + hidden), public gets published only
export async function GET(request: NextRequest) {
  if (!db) {
    return NextResponse.json({ error: 'Service unavailable.' }, { status: 503 })
  }
  try {
    const isAdmin = await isAuthenticated()
    const items = await db.aboutItem.findMany({
      where: isAdmin ? undefined : { published: true },
      orderBy: { order: 'asc' },
    })
    return NextResponse.json(items)
  } catch {
    return NextResponse.json({ error: 'Failed to fetch items.' }, { status: 500 })
  }
}

// POST create new about item
export async function POST(request: NextRequest) {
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
    const body = await request.json()

    const parsed = createAboutItemSchema.safeParse(body)
    if (!parsed.success) {
      const firstError = parsed.error.issues[0]?.message || 'Invalid input.'
      return NextResponse.json({ error: firstError }, { status: 400 })
    }

    const { title, description, image, slug: customSlug, order } = parsed.data
    const published = (body as any).published !== false // default true

    // Generate slug if not provided
    let slug = customSlug || generateSlug(title)

    // Check for duplicate slug
    const existing = await db.aboutItem.findUnique({ where: { slug } })
    if (existing) {
      const allSlugs = (await db.aboutItem.findMany({ select: { slug: true } })).map(
        (i: any) => i.slug
      )
      let counter = 1
      while (allSlugs.includes(`${slug}-${counter}`)) counter++
      slug = `${slug}-${counter}`
    }

    // Determine order
    const agg = await db.aboutItem.aggregate({ _max: { order: true } })
    const itemOrder = order ?? (agg._max.order ?? 0) + 1

    const item = await db.aboutItem.create({
      data: {
        title,
        description,
        image: image || '/assets/im1.png',
        slug,
        order: itemOrder,
        published,
      },
    })

    // Mark section as initialized — public site will now use DB data exclusively
    await markAboutInitialized()

    // Bust page ISR cache + unstable_cache entries immediately
    bustAboutCache()

    return NextResponse.json(item, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Failed to create item.' }, { status: 500 })
  }
}
