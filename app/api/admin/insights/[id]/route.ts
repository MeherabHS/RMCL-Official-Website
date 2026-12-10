import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { isAuthenticated } from '@/lib/auth'
import { revalidatePath } from 'next/cache'
import { refreshSite } from '@/lib/cms-revalidate'
import { CMS_TAGS } from '@/lib/cms-data'
import { updateInsightPostSchema } from '@/lib/validations'
import { verifyCsrf } from '@/lib/security'

export const dynamic = 'force-dynamic'

/**
 * Bust all caches related to the Insights section.
 * revalidatePath('/', 'layout') invalidates both the page-level ISR cache
 * AND all unstable_cache entries under the root layout in Next.js 16.
 */
function bustInsightsCache(slug?: string) {
  refreshSite(CMS_TAGS.insights)
  if (slug) revalidatePath(`/insights/${slug}`, 'page')
}

// PUT update insight
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!prisma) {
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
    const parsed = updateInsightPostSchema.safeParse(body)
    if (!parsed.success) {
      const firstError = parsed.error.issues[0]?.message || 'Invalid input.'
      return NextResponse.json({ error: firstError }, { status: 400 })
    }

    const { title, summary, content, image, slug, published } = parsed.data

    const existing = await prisma.insightPost.findUnique({ where: { id } })
    if (!existing) {
      return NextResponse.json({ error: 'Insight not found.' }, { status: 404 })
    }

    // Check slug uniqueness if changed
    if (slug && slug !== existing.slug) {
      const slugExists = await prisma.insightPost.findUnique({ where: { slug } })
      if (slugExists) {
        return NextResponse.json({ error: 'Slug already in use.' }, { status: 409 })
      }
    }

    const post = await prisma.insightPost.update({
      where: { id },
      data: {
        ...(title !== undefined && { title }),
        ...(summary !== undefined && { summary }),
        ...(content !== undefined && { content }),
        ...(image !== undefined && { image }),
        ...(slug !== undefined && { slug }),
        ...(published !== undefined && { published }),
      },
    })

    // Bust page ISR cache + unstable_cache entries immediately
    bustInsightsCache(post.slug)
    // Also bust old slug path if it changed
    if (existing.slug !== post.slug) {
      revalidatePath(`/insights/${existing.slug}`, 'page')
    }

    return NextResponse.json(post)
  } catch {
    return NextResponse.json({ error: 'Failed to update insight.' }, { status: 500 })
  }
}

// DELETE insight
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!prisma) {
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
    const existing = await prisma.insightPost.findUnique({ where: { id } })
    if (!existing) {
      return NextResponse.json({ error: 'Insight not found.' }, { status: 404 })
    }

    await prisma.insightPost.delete({ where: { id } })

    // Bust page ISR cache + unstable_cache entries immediately
    bustInsightsCache(existing.slug)

    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: 'Failed to delete insight.' }, { status: 500 })
  }
}
