/**
 * Content for the round 2 homepage preview. All of it is RMCL's existing homepage copy,
 * lightly edited for length; nothing new is claimed.
 */

/** Where each homepage service tile links (same targets as the live services section). */
export const serviceHref: Record<string, string> = {
  research: '/services/research',
  'technical-assistance': '/services/technical-assistance-project-management',
  'training-capacity': '/services/training-capacity-development',
  'monitoring-evaluation': '/services/monitoring-evaluation',
  'data-analytics': '/services/data-analytics-reporting',
  'policy-strategic': '/services/policy-development-strategic-advisory',
  'digital-ict': '/services/digital-transformation-ict-solutions',
  'baseline-assessments': '/service-lines/baseline-assessments',
}

/** The six sectors, from the live "About" section. */
export const sectors = [
  {
    title: 'Public Health & Epidemiology',
    description: 'National and sub-national studies on HIV, SRHR, prison health, drug use, immunisation and health systems.',
    image: '/assets/im1.png',
    href: '/services/public-health',
  },
  {
    title: 'Livelihoods & Social Protection',
    description: 'Livelihood assessments, social protection evaluations, poverty and vulnerability analysis, resilience studies.',
    image: '/assets/im2.png',
    href: '/services/livelihood',
  },
  {
    title: 'Agriculture & Rural Transformation',
    description: 'Evidence for farmer services, digital agriculture, smart card systems and agriculture policy.',
    image: '/assets/im3.png',
    href: '/services/agriculture-rural-transformation',
  },
  {
    title: 'Climate & Environmental Health',
    description: 'Climate resilience, environmental health, adaptation planning and community vulnerability assessment.',
    image: '/assets/im4.png',
    href: '/services/environment-climate',
  },
  {
    title: 'Digital Systems & Data Intelligence',
    description: 'MIS, digital monitoring systems, dashboards, data quality frameworks and analytics.',
    image: '/assets/im5.png',
    href: '/services/digital-transformation-ict-solutions',
  },
  {
    title: 'Education, TVET & Skills',
    description: 'Education, TVET, labour market assessments, skills development and inclusive learning systems.',
    image: '/assets/im6.png',
    href: '/services/training-capacity-development',
  },
] as const

export const competencies = [
  'Evidence-based policy frameworks',
  'Large-scale field implementation',
  'Mixed-methods evaluation',
  'Government and donor engagement',
] as const

/** Static insights used when the CMS has not been set up (same as the live fallback). */
export const fallbackInsights = [
  {
    slug: 'drug-use-trends-in-bangladesh-key-findings',
    category: 'Research insight',
    title: 'Drug Use Trends in Bangladesh: Key Findings',
    summary: 'Analysis of national drug use patterns and implications for policy and intervention strategies.',
    image: '/assets/img1.png',
  },
  {
    slug: 'hiv-key-population-mapping-strategic-implications',
    category: 'Research insight',
    title: 'HIV Key Population Mapping: Strategic Implications',
    summary: 'Insights from national mapping studies to improve targeted HIV prevention and service delivery.',
    image: '/assets/img2.png',
  },
  {
    slug: 'data-quality-challenges-in-national-surveys',
    category: 'Research insight',
    title: 'Data Quality Challenges in National Surveys',
    summary: 'Key risks in large-scale survey systems and approaches to strengthen data reliability.',
    image: '/assets/img3.png',
  },
  {
    slug: 'optimizing-immunization-data-systems',
    category: 'Case snapshot',
    title: 'Optimizing Immunization Data Systems (EPI)',
    summary: 'Improving data accuracy and monitoring frameworks for national immunisation programmes.',
    image: '/assets/img4.png',
  },
  {
    slug: 'agriculture-baseline-study-lessons-learned',
    category: 'Case snapshot',
    title: 'Agriculture Baseline Study: Lessons Learned',
    summary: 'Field-level insights from large-scale baseline surveys in agricultural systems.',
    image: '/assets/img5.png',
  },
  {
    slug: 'strengthening-drug-monitoring-systems',
    category: 'Policy brief',
    title: 'Strengthening Drug Monitoring Systems in Bangladesh',
    summary: 'Policy recommendations for building a robust national drug surveillance system.',
    image: '/assets/img6.png',
  },
]

/** img1–img6 are RMCL logo placeholders, not photographs; cards skip them. */
export const isPlaceholderImage = (src?: string | null) => !src || /\/assets\/img[1-6]\.png$/.test(src)
