/**
 * One content model for every service-type page in round 3, built from the live site's three sources:
 *   1. the nine dedicated service data modules (lib/*-service-page-data.ts) → /services/<slug>
 *   2. practice areas in lib/services-data.ts (livelihood, gender-equity, environment-climate, technology) → /services/<slug>
 *   3. service lines in lib/service-lines-data.ts → /service-lines/<slug>
 * Nothing is added: every heading's items come from the source; only section headings are named here.
 */
import { agricultureRuralTransformationServicePageData } from '@/lib/agriculture-rural-transformation-service-page-data'
import { dataAnalyticsServicePageData } from '@/lib/data-analytics-service-page-data'
import { digitalTransformationIctSolutionsServicePageData } from '@/lib/digital-transformation-ict-solutions-service-page-data'
import { monitoringEvaluationServicePageData } from '@/lib/monitoring-evaluation-service-page-data'
import { policyDevelopmentStrategicAdvisoryServicePageData } from '@/lib/policy-development-strategic-advisory-service-page-data'
import { publicHealthServicePageData } from '@/lib/public-health-service-page-data'
import { researchServicePageData } from '@/lib/research-service-page-data'
import { technicalAssistancePmServicePageData } from '@/lib/technical-assistance-pm-service-page-data'
import { trainingCapacityServicePageData } from '@/lib/training-capacity-service-page-data'
import { services as practiceAreas } from '@/lib/services-data'
import { serviceLinesBySlug } from '@/lib/service-lines-data'

export type ListBlock = { heading: string; intro?: string; items: string[] }

export type ServiceModel = {
  slug: string
  href: string
  kind: 'Service' | 'Sector' | 'Service line'
  label: string
  title: string
  shortTitle: string
  intro?: string
  overview: string[]
  challenges?: string[]
  offer: ListBlock
  extra?: ListBlock
  spotlight?: { kicker: string; heading: string; paragraphs: string[]; bullets: string[] }
  outcomes?: ListBlock
  aside: { title: string; body: string; note?: string; related?: { title: string; body: string; href?: string } }
  cta: { heading: string; body: string }
  metadata: { title: string; description: string }
  /** Questions people search for, answered from the page's own facts (./faqs.ts) */
  faqs?: Faq[]
  photo: Photo
  /** A second photograph for the band lower on the page, never the hero's. */
  band: Photo
}

type Src = Record<string, any>

const labels = (xs: readonly (string | { label: string })[] | undefined) =>
  (xs ?? []).map((x) => (typeof x === 'string' ? x : x.label))

import { P, type Photo } from '@/components/preview3/photos'
import { SERVICE_FAQS, type Faq } from './faqs'

/** Hero photographs: RMCL's own images first (see components/preview3/photos.ts). */
const PHOTOS = {
  // General images only: project report covers belong to case studies and insights, not service pages
  research: P.surveyInterview,
  me: P.focusGroupWomen,
  health: P.healthWorker,
  data: P.dataTeam,
  policy: P.consultation,
  ta: P.workshopNotes,
  training: P.workshopTable,
  digital: P.digital,
  agriculture: P.ricePlanting,
  livelihood: P.household,
  gender: P.dialogueKe,
  climate: P.flood,
  technology: P.systemsDesign,
  education: P.classroom,
  baseline: P.focusGroupVillage,
  survey: P.surveyInterview,
  feasibility: P.marketKe,
  tpm: P.charCrossing,
} satisfies Record<string, Photo>

/** A second, different photograph for the band lower on the page: a field scene that fits the hero's subject. */
const BAND: Record<keyof typeof PHOTOS, Photo> = {
  research: P.smallholdersKe, me: P.charCrossing, health: P.healthWorker, data: P.smallholdersKe, policy: P.charCrossing, ta: P.dialogueKe,
  training: P.greenhouseKe, digital: P.marketKe, agriculture: P.ricePlanting, livelihood: P.household, gender: P.smallholdersKe,
  climate: P.flood, technology: P.marketKe, education: P.greenhouseKe, baseline: P.household, survey: P.dialogueKe,
  feasibility: P.smallholdersKe, tpm: P.household,
}
const bandFor = (k: keyof typeof PHOTOS) => BAND[k]

type Dedicated = { data: Src; label: string; short: string; photo: keyof typeof PHOTOS; title?: string; extraKey?: string; extraHeading?: string; extraIntroKey?: string; outcomesKey?: string; outcomesHeading?: string }

const DEDICATED: Record<string, Dedicated> = {
  research: { data: researchServicePageData, label: 'Service', short: 'Research', photo: 'research', outcomesKey: 'coreStrengths', outcomesHeading: 'Why RMCL' },
  'monitoring-evaluation': {
    data: monitoringEvaluationServicePageData, label: 'Monitoring & evaluation', short: 'Monitoring & evaluation', photo: 'me',
    extraKey: 'evaluationApproaches', extraHeading: 'Evaluation approaches', extraIntroKey: 'evaluationApproachesIntro', outcomesKey: 'keyBenefits', outcomesHeading: 'What it gives you',
  },
  'public-health': {
    data: publicHealthServicePageData, label: 'Sector', short: 'Public health', photo: 'health',
    // Page heading in search wording; the live data's "Public Health and Epidemiology" names neither research nor Bangladesh
    title: 'Public Health Research & Epidemiology in Bangladesh',
    extraKey: 'areasOfExpertise', extraHeading: 'Areas of expertise', outcomesKey: 'expectedResults', outcomesHeading: 'Expected results',
  },
  'data-analytics-reporting': {
    data: dataAnalyticsServicePageData, label: 'Data & analytics', short: 'Data analytics', photo: 'data',
    extraKey: 'technicalExpertiseItems', extraHeading: 'Tools and platforms', extraIntroKey: 'technicalExpertiseIntro', outcomesKey: 'keyOutputs', outcomesHeading: 'Key outputs',
  },
  'policy-development-strategic-advisory': {
    data: policyDevelopmentStrategicAdvisoryServicePageData, label: 'Policy & strategy', short: 'Policy & strategy', photo: 'policy',
    extraKey: 'areasOfExpertise', extraHeading: 'Areas of expertise', extraIntroKey: 'areasOfExpertiseIntro', outcomesKey: 'expectedResults', outcomesHeading: 'Expected results',
  },
  'technical-assistance-project-management': {
    data: technicalAssistancePmServicePageData, label: 'Technical assistance', short: 'Technical assistance', photo: 'ta',
    outcomesKey: 'valueAddition', outcomesHeading: 'Value we add',
  },
  'training-capacity-development': {
    data: trainingCapacityServicePageData, label: 'Training & capacity', short: 'Training & capacity', photo: 'training',
    extraKey: 'specializedAreas', extraHeading: 'Specialised areas', extraIntroKey: 'specializedIntro', outcomesKey: 'expectedOutcomes', outcomesHeading: 'Expected outcomes',
  },
  'digital-transformation-ict-solutions': {
    data: digitalTransformationIctSolutionsServicePageData, label: 'Digital & ICT', short: 'Digital & ICT', photo: 'digital',
    extraKey: 'specializedAreas', extraHeading: 'Specialised areas', extraIntroKey: 'specializedIntro', outcomesKey: 'benefits', outcomesHeading: 'Benefits',
  },
  'agriculture-rural-transformation': {
    data: agricultureRuralTransformationServicePageData, label: 'Sector', short: 'Agriculture', photo: 'agriculture',
    extraKey: 'areasOfExpertise', extraHeading: 'Areas of expertise', outcomesKey: 'expectedResults', outcomesHeading: 'Expected results',
  },
}

const PRACTICE_PHOTO: Record<string, keyof typeof PHOTOS> = {
  'public-health': 'health',
  livelihood: 'livelihood',
  'gender-equity': 'gender',
  'environment-climate': 'climate',
  technology: 'technology',
  'education-tvet-skills': 'education',
}
const PRACTICE_SHORT: Record<string, string> = {
  livelihood: 'Livelihoods',
  'gender-equity': 'Gender equity',
  'environment-climate': 'Climate & environment',
  technology: 'Technology',
  'education-tvet-skills': 'Education & skills',
}

const LINE_PHOTO: Record<string, keyof typeof PHOTOS> = {
  'baseline-assessments': 'baseline',
  'survey-data-collection': 'survey',
  'feasibility-market-assessments': 'feasibility',
  'third-party-monitoring': 'tpm',
}
const LINE_SHORT: Record<string, string> = {
  'baseline-assessments': 'Baseline to endline',
  'survey-data-collection': 'Surveys & data collection',
  'feasibility-market-assessments': 'Feasibility & markets',
  'third-party-monitoring': 'Third-party monitoring',
}

function aside(sb: Src | undefined) {
  if (!sb) return { title: 'Discuss your assignment', body: '' }
  const rel = sb.relatedBlurb ?? sb.relatedInsight
  return {
    title: sb.ctaTitle,
    body: sb.ctaIntro,
    note: sb.aboutNote,
    related: rel ? { title: rel.title, body: rel.body ?? rel.description, href: rel.href } : undefined,
  }
}

function fromDedicated(slug: string, d: Dedicated): ServiceModel {
  const s = d.data
  return {
    slug,
    href: `/services/${slug}`,
    kind: d.label === 'Sector' ? 'Sector' : 'Service',
    label: s.heroPill ?? d.label,
    title: d.title ?? s.title,
    shortTitle: d.short,
    intro: s.heroIntro,
    overview: [...(s.overviewParagraphs ?? [])],
    challenges: s.keyChallenges ? [...s.keyChallenges] : undefined,
    offer: { heading: 'What we offer', items: labels(s.solutions) },
    extra: d.extraKey && s[d.extraKey] ? { heading: d.extraHeading!, intro: d.extraIntroKey ? s[d.extraIntroKey] : undefined, items: labels(s[d.extraKey]) } : undefined,
    spotlight: s.featuredExperience
      ? {
          kicker: s.featuredExperience.kicker,
          heading: s.featuredExperience.heading,
          paragraphs: [...s.featuredExperience.paragraphs],
          bullets: [...s.featuredExperience.bullets],
        }
      : undefined,
    outcomes: d.outcomesKey && s[d.outcomesKey] ? { heading: d.outcomesHeading!, items: labels(s[d.outcomesKey]) } : undefined,
    aside: aside(s.sidebar),
    cta: { heading: s.ctaStrip.heading, body: s.ctaStrip.body },
    metadata: { title: s.metadata.title, description: s.metadata.description },
    faqs: SERVICE_FAQS[slug],
    photo: PHOTOS[d.photo],
    band: bandFor(d.photo),
  }
}

function fromPracticeOrLine(slug: string, s: Src, kind: 'Sector' | 'Service line', photo: keyof typeof PHOTOS, short: string): ServiceModel {
  return {
    slug,
    href: kind === 'Sector' ? `/services/${slug}` : `/service-lines/${slug}`,
    kind,
    label: kind,
    title: s.title,
    shortTitle: short,
    intro: s.description,
    overview: s.overviewParagraphs ? [...s.overviewParagraphs] : [s.overview],
    offer: { heading: 'What we offer', items: labels(s.coreServices) },
    extra: s.projectTypes?.length ? { heading: 'Typical assignments', items: [...s.projectTypes] } : undefined,
    outcomes: s.valueProps?.length ? { heading: 'Why RMCL', items: [...s.valueProps] } : undefined,
    aside: aside(s.sidebar),
    cta: { heading: s.ctaStrip.heading, body: s.ctaStrip.body },
    metadata: { title: s.metadata.title, description: s.metadata.description },
    faqs: SERVICE_FAQS[slug],
    photo: PHOTOS[photo],
    band: bandFor(photo),
  }
}

export function getServiceModel(slug: string): ServiceModel | null {
  if (DEDICATED[slug]) return fromDedicated(slug, DEDICATED[slug])
  const p = (practiceAreas as Src)[slug]
  if (p) return fromPracticeOrLine(slug, p, 'Sector', PRACTICE_PHOTO[slug] ?? 'ta', PRACTICE_SHORT[slug] ?? p.title)
  return null
}

export function getServiceLineModel(slug: string): ServiceModel | null {
  const l = (serviceLinesBySlug as Src)[slug]
  return l ? fromPracticeOrLine(slug, l, 'Service line', LINE_PHOTO[slug] ?? 'ta', LINE_SHORT[slug] ?? l.title) : null
}

export const serviceSlugs = () => [...new Set([...Object.keys(DEDICATED), ...Object.keys(practiceAreas)])]
export const serviceLineSlugs = () => Object.keys(serviceLinesBySlug)

/** Every service-type page, for "more services" links. Services first, then sectors, then service lines. */
export function allServiceModels(): ServiceModel[] {
  const list = [
    ...serviceSlugs().map((s) => getServiceModel(s)!),
    ...serviceLineSlugs().map((s) => getServiceLineModel(s)!),
  ]
  const order = { Service: 0, Sector: 1, 'Service line': 2 }
  return list.sort((a, b) => order[a.kind] - order[b.kind])
}
