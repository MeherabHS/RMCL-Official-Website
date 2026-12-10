import type { MetadataRoute } from 'next'
import { siteUrl } from '@/lib/seo'
import { getAboutItems, getInsightPosts } from '@/lib/cms-data'
import { getAllServiceLineSlugs } from '@/lib/service-lines-data'
import { getAllCaseStudySlugs } from '@/lib/case-studies-data'
import { getAllServiceSlugs } from '@/lib/services-data'

/**
 * Date the site's page content was last revised (titles, descriptions and copy in lib/*-data.ts).
 * Bump it whenever that content changes; CMS insights use their own createdAt.
 */
const CONTENT_UPDATED = new Date('2026-12-10')

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Dynamic practice-area service routes from lib/services-data.ts
  const dynamicServiceRoutes: MetadataRoute.Sitemap =
    getAllServiceSlugs().map((slug) => ({
      url: `${siteUrl}/services/${slug}`,
      lastModified: CONTENT_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.8,
    }))

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      lastModified: CONTENT_UPDATED,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${siteUrl}/team`,
      lastModified: CONTENT_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${siteUrl}/contact`,
      lastModified: CONTENT_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${siteUrl}/insights`,
      lastModified: CONTENT_UPDATED,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${siteUrl}/case-studies`,
      lastModified: CONTENT_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${siteUrl}/privacy`,
      lastModified: CONTENT_UPDATED,
      changeFrequency: 'yearly',
      priority: 0.2,
    },
    {
      url: `${siteUrl}/terms`,
      lastModified: CONTENT_UPDATED,
      changeFrequency: 'yearly',
      priority: 0.2,
    },

    // Primary explicit service pages
    {
      url: `${siteUrl}/services/research`,
      lastModified: CONTENT_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${siteUrl}/services/monitoring-evaluation`,
      lastModified: CONTENT_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${siteUrl}/services/policy-development-strategic-advisory`,
      lastModified: CONTENT_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${siteUrl}/services/data-analytics-reporting`,
      lastModified: CONTENT_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${siteUrl}/services/training-capacity-development`,
      lastModified: CONTENT_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${siteUrl}/services/technical-assistance-project-management`,
      lastModified: CONTENT_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${siteUrl}/services/digital-transformation-ict-solutions`,
      lastModified: CONTENT_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${siteUrl}/services/public-health`,
      lastModified: CONTENT_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${siteUrl}/services/agriculture-rural-transformation`,
      lastModified: CONTENT_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ]

  const serviceLineRoutes: MetadataRoute.Sitemap =
    getAllServiceLineSlugs().map((slug) => ({
      url: `${siteUrl}/service-lines/${slug}`,
      lastModified: CONTENT_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.8,
    }))

  const caseStudyRoutes: MetadataRoute.Sitemap =
    getAllCaseStudySlugs().map((slug) => ({
      url: `${siteUrl}/case-studies/${slug}`,
      lastModified: CONTENT_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.8,
    }))

  const cmsPosts = await getInsightPosts()

  const cmsInsightRoutes: MetadataRoute.Sitemap =
    (cmsPosts ?? []).map((post) => ({
      url: `${siteUrl}/insights/${post.slug}`,
      lastModified: post.updatedAt ?? post.createdAt,
      changeFrequency: 'monthly',
      priority: 0.7,
    }))

  // CMS "About" pages (round 3 serves each at /about/<slug>)
  const aboutRoutes: MetadataRoute.Sitemap = ((await getAboutItems()) ?? []).map((item) => ({
    url: `${siteUrl}/about/${item.slug}`,
    lastModified: CONTENT_UPDATED,
    changeFrequency: 'monthly',
    priority: 0.5,
  }))

  const { insightsData } = await import('@/lib/insights-data')

  const staticInsightRoutes: MetadataRoute.Sitemap =
    Object.keys(insightsData).map((slug) => ({
      url: `${siteUrl}/insights/${slug}`,
      lastModified: CONTENT_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.7,
    }))

  // Dynamic services come first so explicit service routes below can
  // override their priority when URLs overlap.
  const routes = [
    ...dynamicServiceRoutes,
    ...staticRoutes,
    ...serviceLineRoutes,
    ...caseStudyRoutes,
    ...staticInsightRoutes,
    ...cmsInsightRoutes,
    ...aboutRoutes,
  ]

  return Array.from(
    new Map(routes.map((route) => [route.url, route])).values()
  )
}