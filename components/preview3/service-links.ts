/**
 * Service names and links shared by the homepage services list (services-index.tsx) and the header's Services
 * dropdown, so both always agree. Keys are the ids in lib/homepage-services-data.ts.
 */
export const SERVICE_HREF: Record<string, string> = {
  research: '/services/research',
  'technical-assistance': '/services/technical-assistance-project-management',
  'training-capacity': '/services/training-capacity-development',
  'monitoring-evaluation': '/services/monitoring-evaluation',
  'data-analytics': '/services/data-analytics-reporting',
  'policy-strategic': '/services/policy-development-strategic-advisory',
  'digital-ict': '/services/digital-transformation-ict-solutions',
  'baseline-assessments': '/service-lines/baseline-assessments',
}

export const SERVICE_SHORT: Record<string, string> = {
  research: 'Research',
  'technical-assistance': 'Technical assistance',
  'training-capacity': 'Training & capacity',
  'monitoring-evaluation': 'Monitoring & evaluation',
  'data-analytics': 'Data analytics',
  'policy-strategic': 'Policy & strategy',
  'digital-ict': 'Digital & ICT',
  'baseline-assessments': 'Baseline to endline',
}

/** Header dropdown: the eight core services, in the homepage order */
export const CORE_SERVICES = Object.keys(SERVICE_HREF).map((id) => ({ label: SERVICE_SHORT[id], href: SERVICE_HREF[id] }))

/** Header dropdown: specialist services that have their own pages but aren't among the eight */
export const SPECIALIST_SERVICES = [
  { label: 'Public health research', href: '/services/public-health' },
  { label: 'Independent evaluation', href: '/services/evaluation' },
  { label: 'Survey & data collection', href: '/service-lines/survey-data-collection' },
  { label: 'Third-party monitoring', href: '/service-lines/third-party-monitoring' },
  { label: 'Feasibility & market assessments', href: '/service-lines/feasibility-market-assessments' },
]
