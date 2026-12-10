
import { prisma } from '@/lib/db'
import { unstable_cache } from 'next/cache'

// ── TeamMember data shape ─────────────────────────────────────────────────────

export interface TeamMemberData {
  id: string
  name: string
  role: string
  department: string
  profileTag: string | null
  imageUrl: string
  bio: string
  /** Newline-separated expertise items */
  expertise: string
  linkedinUrl: string | null
  email: string | null
  phone: string | null
  sortOrder: number
  featured: boolean
  active: boolean
}

export interface AboutItemData {
  id: string
  title: string
  description: string
  image: string
  slug: string
  order: number
  published: boolean
}

export interface InsightPostData {
  id: string
  title: string
  summary: string
  content: string
  image: string
  slug: string
  published: boolean
  createdAt: Date
  updatedAt: Date
}

// Cast prisma to any to avoid stale TS server type cache issues after schema changes.
const db = prisma as any

/** Cache tags for admin-managed content; lib/cms-revalidate.ts clears them on every admin save. */
export const CMS_TAGS = { about: 'cms-about', insights: 'cms-insights', team: 'cms-team' } as const

/**
 * Part of every cache key. Bump it whenever the caching setup changes: entries saved by older code
 * (for example before these caches were tagged) can then never be served again, because a "keep until
 * cleared" entry without the tag could otherwise outlive every admin save.
 */
const CACHE_VERSION = 'v2-tagged'

// ── Cache key constants ───────────────────────────────────────────────────────
const CACHE_KEY_ABOUT = 'cms-about-items'
const CACHE_KEY_INSIGHTS = 'cms-insight-posts'
const CACHE_KEY_INSIGHT_SLUG = 'cms-insight-by-slug'
const CACHE_KEY_ABOUT_SLUG = 'cms-about-by-slug'

// ── Internal cached fetchers ──────────────────────────────────────────────────
// Cached until an admin save clears the tag (lib/cms-revalidate.ts); no timed refresh needed.
// Admin saves call refreshSite() (lib/cms-revalidate.ts): it expires these tags and the cached pages.

const _cachedAboutItems = unstable_cache(
  async (): Promise<AboutItemData[] | null> => {
    if (!db) return null
    try {
      // Fetch initialization flag and items in parallel — single round trip
      const [setting, items] = await Promise.all([
        db.cmsSetting.findUnique({ where: { key: 'about_initialized' } }),
        db.aboutItem.findMany({
          where: { published: true },
          orderBy: { order: 'asc' },
        }),
      ])

      // Not initialized → return null so public site uses static fallback
      if (!setting || setting.value !== 'true') return null

      // Initialized → return DB items (empty array is valid — admin cleared all)
      return (items as any[]).map((item: any): AboutItemData => ({
        id: item.id,
        title: item.title,
        description: item.description,
        image: item.image,
        slug: item.slug,
        order: item.order,
        published: item.published ?? true,
      }))
    } catch {
      return null
    }
  },
  [CACHE_KEY_ABOUT, CACHE_VERSION],
  { revalidate: false, tags: [CMS_TAGS.about] }
)

const _cachedInsightPosts = unstable_cache(
  async (): Promise<InsightPostData[] | null> => {
    if (!db) return null
    try {
      // Fetch initialization flag and posts in parallel — single round trip
      const [setting, posts] = await Promise.all([
        db.cmsSetting.findUnique({ where: { key: 'insights_initialized' } }),
        db.insightPost.findMany({
          where: { published: true },
          orderBy: { createdAt: 'desc' },
        }),
      ])

      // Not initialized → return null so public site uses static fallback
      if (!setting || setting.value !== 'true') return null

      // Initialized → return DB posts (empty array is valid — admin cleared all)
      return (posts as any[]).map((post: any): InsightPostData => ({
        id: post.id,
        title: post.title,
        summary: post.summary,
        content: post.content,
        image: post.image,
        slug: post.slug,
        published: post.published,
        createdAt: post.createdAt,
        updatedAt: post.updatedAt,
      }))
    } catch {
      return null
    }
  },
  [CACHE_KEY_INSIGHTS, CACHE_VERSION],
  { revalidate: false, tags: [CMS_TAGS.insights] }
)

const _cachedInsightBySlug = unstable_cache(
  async (slug: string): Promise<InsightPostData | null> => {
    if (!db) return null
    try {
      const post: any = await db.insightPost.findFirst({
        where: { slug, published: true },
      })
      if (!post) return null
      return {
        id: post.id,
        title: post.title,
        summary: post.summary,
        content: post.content,
        image: post.image,
        slug: post.slug,
        published: post.published,
        createdAt: post.createdAt,
        updatedAt: post.updatedAt,
      }
    } catch {
      return null
    }
  },
  [CACHE_KEY_INSIGHT_SLUG, CACHE_VERSION],
  { revalidate: false, tags: [CMS_TAGS.insights] }
)

const _cachedAboutItemBySlug = unstable_cache(
  async (slug: string): Promise<AboutItemData | null> => {
    if (!db) return null
    try {
      const item: any = await db.aboutItem.findFirst({
        where: { slug, published: true },
      })
      if (!item) return null
      return {
        id: item.id,
        title: item.title,
        description: item.description,
        image: item.image,
        slug: item.slug,
        order: item.order,
        published: item.published ?? true,
      }
    } catch {
      return null
    }
  },
  [CACHE_KEY_ABOUT_SLUG, CACHE_VERSION],
  { revalidate: false, tags: [CMS_TAGS.about] }
)

// ── Team Members cached fetcher ───────────────────────────────────────────────

const CACHE_KEY_TEAM = 'cms-team-members'

const _cachedTeamMembers = unstable_cache(
  async (): Promise<TeamMemberData[] | null> => {
    if (!db) return null
    try {
      const [setting, members]: [any, any[]] = await Promise.all([
        db.cmsSetting.findUnique({ where: { key: 'team_initialized' } }),
        db.teamMember.findMany({ where: { active: true }, orderBy: { sortOrder: 'asc' } }),
      ])
      // Until the built-in team has been imported (admin → Team → Import), the site keeps the static list,
      // so a half-filled database can never drop people from the Team page.
      if (!setting || setting.value !== 'true') return null
      return members.map((m: any): TeamMemberData => ({
        id: m.id,
        name: m.name,
        role: m.role,
        department: m.department,
        profileTag: m.profileTag ?? null,
        imageUrl: m.imageUrl ?? '',
        bio: m.bio ?? '',
        expertise: m.expertise ?? '',
        linkedinUrl: m.linkedinUrl ?? null,
        email: m.email ?? null,
        phone: m.phone ?? null,
        sortOrder: m.sortOrder ?? 0,
        featured: m.featured ?? false,
        active: m.active ?? true,
      }))
    } catch {
      return null
    }
  },
  [CACHE_KEY_TEAM, CACHE_VERSION],
  { revalidate: false, tags: [CMS_TAGS.team] }
)

// ── Public exports as named async functions ───────────────────────────────────
// Named function exports (not const arrow functions) ensure they are always
// callable after module reload, revalidatePath, and hot-module replacement.

/**
 * Fetch published about items from the database (cached for 5 min).
 * Returns null if CMS not initialized → public site uses static fallback.
 * Returns [] if initialized but admin cleared all items.
 * Returns [...] if initialized with published items.
 */
export async function getAboutItems(): Promise<AboutItemData[] | null> {
  return _cachedAboutItems()
}

/**
 * Fetch published insight posts from the database (cached for 5 min).
 * Returns null if CMS not initialized → public site uses static fallback.
 * Returns [] if initialized but admin cleared all posts.
 * Returns [...] if initialized with published posts.
 */
export async function getInsightPosts(): Promise<InsightPostData[] | null> {
  return _cachedInsightPosts()
}

/**
 * Fetch a single PUBLISHED insight by slug (cached for 5 min).
 * Returns null if not found or unpublished — caller should call notFound().
 */
export async function getInsightBySlug(slug: string): Promise<InsightPostData | null> {
  return _cachedInsightBySlug(slug)
}

/**
 * Fetch a single PUBLISHED about item by slug (cached for 5 min).
 * Returns null if not found or unpublished — caller should call notFound().
 */
export async function getAboutItemBySlug(slug: string): Promise<AboutItemData | null> {
  return _cachedAboutItemBySlug(slug)
}

/**
 * Fetch active team members from the database (cached for 5 min).
 * Returns null if DB unavailable → public site uses static fallback.
 * Returns [] if DB has no active members.
 * Returns [...] if DB has active members.
 */
export async function getTeamMembers(): Promise<TeamMemberData[] | null> {
  return _cachedTeamMembers()
}
