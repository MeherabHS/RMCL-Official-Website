import type { MetadataRoute } from 'next'
import { siteUrl } from '@/lib/seo'
import { getInsightPosts } from '@/lib/cms-data'
import { getAllServiceLineSlugs } from '@/lib/service-lines-data'
import { getAllCaseStudySlugs } from '@/lib/case-studies-data'
import { getAllServiceSlugs } from '@/lib/services-data'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Dynamic practice-area service routes from lib/services-data.ts
  const dynamicServiceRoutes: MetadataRoute.Sitemap =
    getAllServiceSlugs().map((slug) => ({
      url: `${siteUrl}/services/${slug}`,
      changeFrequency: 'monthly',
      priority: 0.8,
    }))

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${siteUrl}/team`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${siteUrl}/contact`,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${siteUrl}/case-studies`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${siteUrl}/privacy`,
      changeFrequency: 'yearly',
      priority: 0.2,
    },
    {
      url: `${siteUrl}/terms`,
      changeFrequency: 'yearly',
      priority: 0.2,
    },

    // Primary explicit service pages
    {
      url: `${siteUrl}/services/research`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${siteUrl}/services/monitoring-evaluation`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${siteUrl}/services/policy-development-strategic-advisory`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${siteUrl}/services/data-analytics-reporting`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${siteUrl}/services/training-capacity-development`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${siteUrl}/services/technical-assistance-project-management`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${siteUrl}/services/digital-transformation-ict-solutions`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${siteUrl}/services/public-health`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${siteUrl}/services/agriculture-rural-transformation`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ]

  const serviceLineRoutes: MetadataRoute.Sitemap =
    getAllServiceLineSlugs().map((slug) => ({
      url: `${siteUrl}/service-lines/${slug}`,
      changeFrequency: 'monthly',
      priority: 0.8,
    }))

  const caseStudyRoutes: MetadataRoute.Sitemap =
    getAllCaseStudySlugs().map((slug) => ({
      url: `${siteUrl}/case-studies/${slug}`,
      changeFrequency: 'monthly',
      priority: 0.8,
    }))

  const cmsPosts = await getInsightPosts()

  const cmsInsightRoutes: MetadataRoute.Sitemap =
    (cmsPosts ?? []).map((post) => ({
      url: `${siteUrl}/insights/${post.slug}`,
      lastModified: post.createdAt,
      changeFrequency: 'monthly',
      priority: 0.7,
    }))

  const { insightsData } = await import('@/lib/insights-data')

  const staticInsightRoutes: MetadataRoute.Sitemap =
    Object.keys(insightsData).map((slug) => ({
      url: `${siteUrl}/insights/${slug}`,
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
  ]

  return Array.from(
    new Map(routes.map((route) => [route.url, route])).values()
  )
}