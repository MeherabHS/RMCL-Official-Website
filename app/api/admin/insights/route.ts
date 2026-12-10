/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { isAuthenticated } from '@/lib/auth'
import { generateSlug } from '@/lib/slug'
import { revalidatePath } from 'next/cache'
import { refreshSite } from '@/lib/cms-revalidate'
import { CMS_TAGS } from '@/lib/cms-data'
import { createInsightPostSchema } from '@/lib/validations'
import { verifyCsrf } from '@/lib/security'

export const dynamic = 'force-dynamic'

const db = prisma as any

/** Set the insights_initialized flag so public site uses DB data exclusively. */
async function markInsightsInitialized() {
  try {
    await db.cmsSetting.upsert({
      where: { key: 'insights_initialized' },
      update: { value: 'true' },
      create: { key: 'insights_initialized', value: 'true' },
    })
  } catch {
    // non-fatal
  }
}

/**
 * Bust all caches related to the Insights section.
 * revalidatePath('/', 'layout') invalidates both the page-level ISR cache
 * AND all unstable_cache entries under the root layout in Next.js 16.
 */
function bustInsightsCache(slug?: string) {
  refreshSite(CMS_TAGS.insights)
  if (slug) revalidatePath(`/insights/${slug}`, 'page')
}

// GET insights — admin gets all (published + unpublished), public gets published only
export async function GET(request: NextRequest) {
  if (!db) {
    return NextResponse.json({ error: 'Service unavailable.' }, { status: 503 })
  }
  try {
    const isAdmin = await isAuthenticated()
    const posts = await db.insightPost.findMany({
      where: isAdmin ? undefined : { published: true },
      orderBy: { createdAt: 'desc' },
    })
    return NextResponse.json(posts)
  } catch {
    return NextResponse.json({ error: 'Failed to fetch insights.' }, { status: 500 })
  }
}

// POST create new insight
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

    const parsed = createInsightPostSchema.safeParse(body)
    if (!parsed.success) {
      const firstError = parsed.error.issues[0]?.message || 'Invalid input.'
      return NextResponse.json({ error: firstError }, { status: 400 })
    }

    const { title, summary, content, image, slug: customSlug, published } = parsed.data

    // Generate slug if not provided
    let slug = customSlug || generateSlug(title)

    // Check for duplicate slug
    const existing = await db.insightPost.findUnique({ where: { slug } })
    if (existing) {
      const allSlugs = (await db.insightPost.findMany({ select: { slug: true } })).map(
        (i: any) => i.slug
      )
      let counter = 1
      while (allSlugs.includes(`${slug}-${counter}`)) counter++
      slug = `${slug}-${counter}`
    }

    const post = await db.insightPost.create({
      data: {
        title,
        summary,
        content,
        image: image || '/assets/img1.png',
        slug,
        published,
      },
    })

    // Mark section as initialized — public site will now use DB data exclusively
    await markInsightsInitialized()

    // Bust page ISR cache + unstable_cache entries immediately
    bustInsightsCache(slug)

    return NextResponse.json(post, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Failed to create insight.' }, { status: 500 })
  }
}
