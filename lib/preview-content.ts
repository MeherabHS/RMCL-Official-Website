/**
 * Content for the redesign previews (/preview/*).
 * Everything here is RMCL's existing content, read from the site's own data modules.
 * Items marked `source: 'public-post'` come from RMCL's public website insights or
 * LinkedIn posts (read 2026-12-03) and still need the owner's confirmation.
 */
import { homepageServices } from '@/lib/homepage-services-data'
import { getAllCaseStudies } from '@/lib/case-studies-data'
import { insightsData } from '@/lib/insights-data'
import { partners } from '@/lib/partners-data'

export const services = homepageServices

export const caseStudies = getAllCaseStudies()

export const insights = Object.entries(insightsData).map(([slug, v]) => ({ slug, ...v }))

export const clientLogos = partners

export const offices = [
  {
    id: 'dhaka',
    city: 'Dhaka',
    country: 'Bangladesh',
    role: 'Headquarters',
    address: '1286/3 Begum Rokeya Sarani, Level A-05, Kazipara, Dhaka 1216',
    phone: '+880 1842 991971',
    email: 'info@rm-consultants.asia',
    tz: 'Asia/Dhaka',
    utc: 'UTC+6',
    lead: { name: 'Furkan Hossain', role: 'Chairman & CEO', image: '/assets/furkan-hossain.png' },
  },
  {
    id: 'nairobi',
    city: 'Nairobi',
    country: 'Kenya',
    role: 'East Africa regional office',
    address: 'P.O. Box 201-00200, Nbaruk Road, Golf Course, Nairobi',
    phone: null,
    email: 'info@rm-consultants.asia',
    tz: 'Africa/Nairobi',
    utc: 'UTC+3',
    lead: { name: 'Dr. May H. Maloba', role: 'Country Director, RMCL Kenya', image: '/assets/may-maloba.png' },
  },
] as const

export const leadership = [
  { name: 'Furkan Hossain', role: 'Chairman & CEO', image: '/assets/furkan-hossain.png' },
  { name: 'Dr. May H. Maloba', role: 'Country Director, RMCL Kenya', image: '/assets/may-maloba.png' },
  { name: 'Md. Fakhrul Hasan', role: 'Managing Director', image: '/assets/fakhrul-hasan.png' },
  { name: 'Engr. Golam Rahman', role: 'Executive Director', image: '/assets/golam-rahman.png' },
  { name: 'Prof. Dr. Mohammad Tajul Islam', role: 'Senior Advisor, Research', image: '/assets/tajul.webp' },
  { name: 'Prof. Dr. Md. Kapil Ahmed', role: 'Senior Advisor, Evaluations', image: '/assets/kapil.png' },
  { name: 'Lutfunnaher Shimul', role: 'Head of Program Operations', image: '/assets/lutfunnaher-shimul.png' },
  { name: 'S.M. Mobasharul Islam', role: 'Head of Monitoring and Evaluation', image: '/assets/mbh.jpeg' },
] as const

/** The six sectors as RMCL lists them on the current homepage. */
export const sectors = [
  { name: 'Public health & epidemiology', href: '/services/public-health' },
  { name: 'Livelihoods & social protection', href: '/services/livelihood' },
  { name: 'Agriculture & rural transformation', href: '/services/agriculture-rural-transformation' },
  { name: 'Climate & environmental health', href: '/services/environment-climate' },
  { name: 'Digital systems & data intelligence', href: '/services/digital-transformation-ict-solutions' },
  { name: 'Education, TVET & skills', href: '/services/education-tvet-skills' },
] as const

export type Assignment = {
  title: string
  client: string
  sector: string
  type: string
  place: string
  year: string
  href?: string
  source: 'site' | 'public-post'
}

/** Experience register: the five case studies plus assignments RMCL has posted publicly. */
export const assignments: Assignment[] = [
  ...caseStudies.map((c) => ({
    title: c.shortTitle,
    client: c.clientType,
    sector: c.sector.split(/[,&]/)[0].trim(),
    type: c.assignmentType.split('/')[0].trim(),
    place: c.geography,
    year: '',
    href: `/case-studies/${c.slug}`,
    source: 'site' as const,
  })),
  { title: 'Estimation of the number and category of persons using drugs', client: 'Department of Narcotics Control, with Bangladesh Medical University', sector: 'Public Health', type: 'Prevalence study', place: 'Bangladesh', year: '2025', source: 'public-post' },
  { title: 'Prison Health Guideline', client: 'Ministry of Home Affairs', sector: 'Public Health', type: 'Policy development', place: 'Bangladesh', year: '', source: 'public-post' },
  { title: 'Rapid situation and response assessment, PWID and FSW', client: 'Save the Children', sector: 'Public Health', type: 'Rapid assessment', place: '14 districts, Bangladesh', year: '', source: 'public-post' },
  { title: 'Urban Health Facility Survey (UPHCSDP-II)', client: 'With GOPA', sector: 'Public Health', type: 'Facility survey', place: 'Bangladesh', year: '', source: 'public-post' },
  { title: 'GRiVET mid-term evaluation', client: 'UCEP, funded by the Government of Canada', sector: 'Education & TVET', type: 'Mid-term evaluation', place: 'Bangladesh', year: '2026', source: 'public-post' },
  { title: 'AI in TVET training of trainers', client: 'GIZ ADVANTAGE and UCEP', sector: 'Education & TVET', type: 'Training', place: 'Bangladesh', year: '2026', source: 'public-post' },
  { title: 'STRIDES poultry and cattle biosecurity', client: 'FHI 360', sector: 'Agriculture', type: 'Field study', place: '15 districts, Bangladesh', year: '2026', source: 'public-post' },
  { title: 'DURBAR girls-led climate action', client: 'AVAS with Plan International', sector: 'Climate', type: 'Assessment', place: 'Bangladesh', year: '2026', source: 'public-post' },
  { title: 'HIV and TB nursing curriculum workshop', client: 'NASC, DGHS', sector: 'Public Health', type: 'Technical assistance', place: 'Bangladesh', year: '2026', source: 'public-post' },
  { title: 'Rohingya response endline', client: 'Humanitarian programme', sector: 'Humanitarian', type: 'Endline evaluation', place: "Cox's Bazar, Bangladesh", year: '', source: 'public-post' },
  { title: 'OPORAJITA RMG baseline', client: 'Livelihoods programme', sector: 'Livelihoods', type: 'Baseline', place: 'Bangladesh', year: '', source: 'public-post' },
]

/** Publications for the report library (direction A). Covers exist only where RMCL has one. */
export const publications = [
  {
    slug: 'drug-use-estimation-bangladesh',
    title: 'Estimation of the number and category of persons abusing drugs and associated factors',
    kind: 'Study report',
    client: 'Department of Narcotics Control',
    partner: 'Bangladesh Medical University',
    place: 'Bangladesh, nationwide',
    date: 'June 2025',
    cover: '/assets/img1.jpeg',
    // Summary text not yet supplied by RMCL; described only from its cover.
    blurb: 'A nationwide study in Bangladesh for the Department of Narcotics Control, carried out with Bangladesh Medical University.',
    insight: null as string | null,
  },
  ...insights.map((i) => ({
    slug: i.slug,
    title: i.title,
    kind: i.category,
    client: '',
    partner: '',
    place: 'Bangladesh',
    date: '',
    cover: null as string | null,
    blurb: i.summary,
    insight: i.slug as string | null,
  })),
]
