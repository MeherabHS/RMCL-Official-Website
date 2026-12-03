import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft } from 'lucide-react'
import { getAboutItemBySlug, getAboutItems } from '@/lib/cms-data'
import { siteUrl } from '@/lib/seo'

// ISR: revalidate every 60 seconds (also invalidated on admin save via revalidatePath)
export const revalidate = 60

type PageProps = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params

  // Only serve published items — getAboutItemBySlug filters by published: true
  const item = await getAboutItemBySlug(slug)

  if (item) {
    return {
      title: item.title,
      description: item.description,

      alternates: {
        canonical: `${siteUrl}/about/${slug}`,
      },
    }
  }

  return {
    title: 'About',
    robots: {
      index: false,
      follow: false,
    },
  }
}

export default async function AboutSlugPage({ params }: PageProps) {
  const { slug } = await params

  // Only serve published items — unpublished returns 404
  const item = await getAboutItemBySlug(slug)

  if (!item) {
    notFound()
  }

  // Fetch all published items for "related" section
  const allItems = await getAboutItems()
  const relatedItems = allItems
    ? allItems.filter((i) => i.slug !== slug && i.published).slice(0, 3)
    : []

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-[#F8FAFC] border-b border-[#D6E6F5]">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 pt-12 pb-14">
          <Link
            href="/#about"
            className="inline-flex items-center gap-2 text-[13px] text-slate-400
                       hover:text-slate-600 transition-colors duration-150 mb-8 group"
          >
            <ArrowLeft className="h-3.5 w-3.5 group-hover:-translate-x-0.5 transition-transform" />
            Back to About
          </Link>

          <span
            className="inline-block text-[11px] font-semibold tracking-[0.14em]
                       uppercase px-3 py-1 rounded-full mb-5 bg-[#EEF6FD] text-[#3A8DCC]"
          >
            About RMCL
          </span>

          <h1
            className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight
                       leading-[1.15] max-w-3xl mb-5"
          >
            {item.title}
          </h1>

          <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-3xl">
            {item.description}
          </p>
        </div>
      </section>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 lg:px-8 py-14">
        {/* Featured image */}
        {item.image && (
          <div className="relative w-full h-64 md:h-80 rounded-2xl overflow-hidden mb-10 bg-slate-100">
            <Image
              src={item.image}
              alt={item.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 800px"
            />
          </div>
        )}

        {/* Description content */}
        <article className="prose prose-slate max-w-none">
          <p className="text-[15.5px] text-slate-600 leading-[1.8] mb-5">
            {item.description}
          </p>
          <p className="text-[15.5px] text-slate-600 leading-[1.8] mb-5">
            RMCL provides rigorous, evidence-based consulting in this sector, drawing on over 25 years
            of experience across 40+ nations. Our team combines deep domain expertise with robust
            methodological frameworks to deliver actionable intelligence for policy-makers, development
            partners, and implementing agencies.
          </p>
        </article>

        {/* Related items */}
        {relatedItems.length > 0 && (
          <div className="mt-14 pt-8 border-t border-[#D6E6F5]">
            <h2 className="text-lg font-semibold text-slate-900 mb-6">Other Sectors</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {relatedItems.map((related) => (
                <Link
                  key={related.id}
                  href={`/about/${related.slug}`}
                  className="group p-4 rounded-xl border border-slate-200 hover:border-[#1E90FF]/30
                             hover:shadow-md transition-all duration-200"
                >
                  <div className="relative w-full h-28 rounded-lg overflow-hidden bg-slate-100 mb-3">
                    {related.image && (
                      <Image
                        src={related.image}
                        alt={related.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    )}
                  </div>

                  <h3 className="text-sm font-semibold text-slate-900 group-hover:text-[#1E90FF] transition-colors">
                    {related.title}
                  </h3>

                  <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                    {related.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="mt-12 pt-8 border-t border-[#D6E6F5]">
          <p className="text-sm text-slate-400">
            RMCL — Research &amp; Management Consultants Ltd.
          </p>
        </div>
      </div>
    </div>
  )
}