import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft } from 'lucide-react'

type AboutTile = { id: string; title: string; description: string; image: string; slug: string }

/** Public page for one About tile (/about/[slug]); also used by the admin live preview. */
export function AboutDetailPage({ item, relatedItems }: { item: AboutTile; relatedItems: AboutTile[] }) {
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
            RMCL has delivered research, evaluation and advisory assignments in this sector since 2018,
            from offices in Dhaka and Nairobi, for policy-makers, development partners and implementing
            agencies.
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
