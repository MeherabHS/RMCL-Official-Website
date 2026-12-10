import Link from "@/components/preview3/r3-link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  Accent,
  ButtonLink,
  CheckList,
  CloseCta,
  NumberedRows,
  PageHero,
  Prose,
  Section,
  SectionHead,
} from "@/components/preview3/ui";
import { allServiceModels, type ServiceModel } from "./model";
import { JsonLd, breadcrumbJsonLd, serviceJsonLd } from "@/lib/jsonld";
import { FaqSection } from "@/components/preview3/faq";

/** Splits a title so its last word can carry the serif accent. */
function accentTitle(
  title: string,
  t: "white" | "blue" | "navy" | "paper" = "white",
) {
  const words = title.split(" ");
  if (words.length < 3) return title;
  return (
    <>
      {words.slice(0, -1).join(" ")}{" "}
      <Accent t={t}>{words[words.length - 1]}</Accent>
    </>
  );
}

/** Six related pages: the same kind first (service, sector or service line), then the rest. */
function related(m: ServiceModel) {
  const all = allServiceModels().filter((o) => o.href !== m.href);
  return [
    ...all.filter((o) => o.kind === m.kind),
    ...all.filter((o) => o.kind !== m.kind),
  ].slice(0, 6);
}

/**
 * One template for services, sectors and service lines (see ./model.ts):
 * hero → overview with contact card → challenges → offer (+ approaches) → spotlight → outcomes → related → close.
 */
export default function ServicePage({ m }: { m: ServiceModel }) {
  const crumbs = [
    { label: "Home", href: "/" },
    {
      label:
        m.kind === "Service line"
          ? "Service lines"
          : m.kind === "Sector"
            ? "Sectors"
            : "Services",
      href: m.kind === "Sector" ? "/#sectors" : "/#services",
    },
    { label: m.shortTitle },
  ];

  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd({
            path: m.href,
            name: m.title,
            description: m.metadata.description,
          }),
          breadcrumbJsonLd([
            [
              m.kind === "Sector" ? "Sectors" : "Services",
              m.kind === "Sector" ? "/#sectors" : "/#services",
            ],
            [m.shortTitle, m.href],
          ]),
        ]}
      />

      <PageHero
        crumbs={crumbs}
        title={m.title}
        intro={m.metadata.description}
        photo={m.photo}
      >
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
          <ButtonLink href="/contact" variant="light">
            Discuss an assignment
          </ButtonLink>
          <Link
            href="#overview"
            className="r3-link inline-flex min-h-11 items-center gap-2 text-[16px] font-semibold text-[#071A3D]"
          >
            Read the overview{" "}
            <ArrowRight className="h-4 w-4 rotate-90" aria-hidden />
          </Link>
        </div>
      </PageHero>

      {/* Overview with the practical contact card */}
      <Section id="overview" labelledBy="svc-overview">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:gap-20">
          <div>
            <p className="r3-label mb-5 text-[#0B63CE]">Overview</p>
            <h2 id="svc-overview" className="sr-only">
              Overview
            </h2>
            <Prose
              paragraphs={[...(m.intro ? [m.intro] : []), ...m.overview]}
            />
          </div>
          <aside>
            <div className="grid gap-6 lg:sticky lg:top-28">
              <div className="rounded-[20px] bg-[#071A3D] p-7 text-white">
                <p className="display text-[1.5rem] font-semibold !leading-[1.15]">
                  {m.aside.title}
                </p>
                {m.aside.body && (
                  <p className="mt-3 text-[15px] leading-[1.6] text-white/75">
                    {m.aside.body}
                  </p>
                )}
                <div className="mt-6">
                  <ButtonLink href="/contact" variant="blue">
                    Contact the team
                  </ButtonLink>
                </div>
              </div>
              {m.aside.related && (
                <div className="border-t border-[#071A3D] pt-5">
                  <p className="r3-label text-[#0B63CE]">Related</p>
                  {m.aside.related.href ? (
                    <Link
                      href={m.aside.related.href}
                      className="group mt-2 block"
                    >
                      <span className="display block text-[1.2rem] font-semibold !leading-[1.2] text-[#071A3D] group-hover:text-[#0F6FE0]">
                        {m.aside.related.title}
                      </span>
                      <span className="mt-2 block text-[15px] leading-[1.6] text-[#5B6782]">
                        {m.aside.related.body}
                      </span>
                    </Link>
                  ) : (
                    <>
                      <p className="display mt-2 text-[1.2rem] font-semibold !leading-[1.2] text-[#071A3D]">
                        {m.aside.related.title}
                      </p>
                      <p className="mt-2 text-[15px] leading-[1.6] text-[#5B6782]">
                        {m.aside.related.body}
                      </p>
                    </>
                  )}
                </div>
              )}
            </div>
          </aside>
        </div>
      </Section>

      {/* The problems clients bring, two columns so the band stays short */}
      {m.challenges && m.challenges.length > 0 && (
        <Section t="navy" labelledBy="svc-challenges">
          <SectionHead
            id="svc-challenges"
            t="navy"
            size="md"
            title={
              <>
                The problems we are <Accent t="navy">asked</Accent> to solve
              </>
            }
          />
          <ol className="mt-8 grid border-t border-white/25 md:grid-cols-2 md:gap-x-12">
            {m.challenges.map((c, i) => (
              <li
                key={c}
                className="grid grid-cols-[2.5rem_1fr] gap-3 border-b border-white/15 py-5"
              >
                <span className="pt-1 text-[14px] font-medium tabular-nums text-[#7FD3FF]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="display text-[clamp(1.15rem,1.6vw,1.45rem)] font-semibold !leading-[1.25]">
                  {c}
                </span>
              </li>
            ))}
          </ol>
        </Section>
      )}

      {/* What we offer, with the approaches / areas beside it */}
      <Section t="paper" labelledBy="svc-offer">
        <div
          className={`grid gap-12 ${m.extra ? "lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16" : ""}`}
        >
          <div>
            <SectionHead
              id="svc-offer"
              t="paper"
              size="md"
              title={accentTitle("How RMCL can help", "paper")}
            />
            <div className="mt-8">
              <CheckList
                items={m.offer.items}
                t="paper"
                cols={m.extra ? 1 : 2}
              />
            </div>
          </div>
          {m.extra && (
            <div className="r3-glass rounded-[22px] p-7 md:p-9 lg:sticky lg:top-28 lg:self-start">
              <p className="r3-label text-[#0B63CE]">{m.extra.heading}</p>
              {m.extra.intro && (
                <p className="mt-4 text-[16px] leading-[1.65] text-[#5B6782]">
                  {m.extra.intro}
                </p>
              )}
              <ul className="mt-6 flex flex-wrap gap-2.5">
                {m.extra.items.map((it) => (
                  <li
                    key={it}
                    className="rounded-full border border-white/80 bg-white/70 px-4 py-2.5 text-[15px] font-medium text-[#071A3D]"
                  >
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </Section>

      {m.spotlight && (
        <Section t="blue" labelledBy="svc-spotlight">
          <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <div>
              <p className="r3-label mb-5 text-[#071A3D]">
                {m.spotlight.kicker}
              </p>
              <h2
                id="svc-spotlight"
                className="display text-[clamp(1.9rem,3.4vw,3.2rem)] font-bold"
              >
                {accentTitle(m.spotlight.heading, "blue")}
              </h2>
              <div className="mt-6">
                <Prose
                  paragraphs={m.spotlight.paragraphs}
                  t="blue"
                  lead={false}
                />
              </div>
            </div>
            <div className="lg:sticky lg:top-28 lg:self-start lg:pt-14">
              <CheckList items={m.spotlight.bullets} t="blue" cols={1} />
            </div>
          </div>
        </Section>
      )}

      {m.outcomes && (
        <Section labelledBy="svc-outcomes">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            {/* Heading stays in view while the list scrolls past */}
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionHead
                id="svc-outcomes"
                size="md"
                title={accentTitle(
                  m.outcomes.heading === "Why RMCL"
                    ? "Why clients choose RMCL"
                    : "What the work delivers",
                )}
              />
            </div>
            <NumberedRows items={m.outcomes.items.map((o) => ({ title: o }))} />
          </div>
        </Section>
      )}

      {m.faqs && <FaqSection faqs={m.faqs} id="svc-faq" />}

      {/* Six related pages, not the whole catalogue */}
      <Section t="paper" labelledBy="svc-more">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead
            id="svc-more"
            t="paper"
            size="md"
            title={
              <>
                Related <Accent t="paper">services</Accent>
              </>
            }
          />
          <Link
            href="/#services"
            className="r3-link inline-flex min-h-11 items-center gap-2 text-[16px] font-semibold text-[#071A3D]"
          >
            All services <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {related(m).map((o) => (
            <li key={o.href}>
              <Link
                href={o.href}
                className="r3-glass r3-lift group flex h-full items-center justify-between gap-6 rounded-[18px] p-6"
              >
                <span>
                  <span className="block text-[12px] font-semibold uppercase tracking-[0.12em] text-[#5B6782]">
                    {o.kind}
                  </span>
                  <span className="display mt-1.5 block text-[1.3rem] font-semibold !leading-[1.15] text-[#071A3D] transition-colors group-hover:text-[#0F6FE0]">
                    {o.shortTitle}
                  </span>
                </span>
                <span className="r3-case-arrow flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#071A3D]/15 text-[#071A3D] group-hover:-rotate-45 group-hover:border-[#1E90FF] group-hover:bg-[#1E90FF] group-hover:text-white">
                  <ArrowUpRight className="h-5 w-5" aria-hidden />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <CloseCta
        title={m.cta.heading}
        body={m.cta.body}
      />
    </>
  );
}
