/**
 * Homepage Services section only — informational tiles (not linked to `/services/[slug]`).
 * Practice-area detail pages remain in `lib/services-data.ts`.
 */

export interface HomepageService {
  id: string
  title: string
  description: string
  /** Lucide icon name; must exist in `SERVICE_LUCIDE_ICONS`. */
  icon: string
  tags: string[]
}

export const homepageServices: HomepageService[] = [
  {
    id: 'research',
    title: 'Research',
    description:
      'Robust study design, primary data collection, and analysis that produce credible, decision-ready evidence.',
    icon: 'Microscope',
    tags: ['Study design', 'Field research', 'Quality studies'],
  },
  {
    id: 'technical-assistance',
    title: 'Technical Assistance and Project Management',
    description:
      'Hands-on implementation support, work planning, and on-site coordination to keep programmes on scope, time, and budget.',
    icon: 'Briefcase',
    tags: ['Implementation', 'Coordination', 'Delivery'],
  },
  {
    id: 'training-capacity',
    title: 'Training and Capacity Development',
    description:
      'Structured learning pathways, workshops, and institutional strengthening that build lasting team skills.',
    icon: 'GraduationCap',
    tags: ['Workshops', 'Mentoring', 'Toolkit roll-out'],
  },
  {
    id: 'monitoring-evaluation',
    title: 'Monitoring and Evaluation',
    description:
      'MEL frameworks, indicators, and reviews that track performance and support adaptive management.',
    icon: 'LineChart',
    tags: ['MEL plans', 'Indicators', 'Reviews'],
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics and Reporting',
    description:
      'Cleaning, analysis, and visualization pipelines that turn raw data into clear dashboards and reports.',
    icon: 'BarChart3',
    tags: ['Analytics', 'Dashboards', 'Reporting'],
  },
  {
    id: 'policy-strategic',
    title: 'Policy Development and Strategic Advisory',
    description:
      'Options analysis, reform roadmaps, and strategic notes aligned to government and donor priorities.',
    icon: 'FileSearch',
    tags: ['Policy briefs', 'Strategy', 'Stakeholder dialogue'],
  },
  {
    id: 'digital-ict',
    title: 'Digital Transformation and ICT Solutions',
    description:
      'Digital workflows, data platforms, and ICT options that improve reliability, access, and scale.',
    icon: 'Cloud',
    tags: ['Systems', 'Integration', 'Change readiness'],
  },
  {
    id: 'baseline-assessments',
    title: 'Baseline Midline and Endline Assessments',
    description:
      'Standardized survey rounds and quality assurance for credible baseline, midline, and endline results.',
    icon: 'ClipboardCheck',
    tags: ['Surveys', 'QA/QC', 'Trend comparison'],
  },
]
