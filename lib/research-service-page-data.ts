/**
 * Dedicated Research service page content (`/services/research`).
 * Separate from practice-area routes in `services-data.ts` and from other `service-lines` pages.
 */
export const researchServicePageData = {
  metadata: {
    title: 'Research Consulting Services in Bangladesh',
    description:
  'RMCL provides research consulting services in Bangladesh, including quantitative, qualitative, mixed-methods, social and development research, household surveys, KAP studies, needs assessments, operational research, public health research, and policy studies for governments, NGOs, donors, and institutions.',
  },
  title: 'Research',
heroIntro:
  'Research and Management Consultants Ltd. (RMCL) provides research consulting services in Bangladesh for governments, development partners, NGOs, academic institutions, and private sector organizations. RMCL specializes in quantitative, qualitative, and mixed-method research, including social and development research, household surveys, KAP studies, needs assessments, baseline studies, public health research, operational research, and analytical studies that support policy formulation, programme design, and strategic decision-making.',
  overviewParagraphs: [
'RMCL provides research services across public health, governance, agriculture, climate, education, livelihoods, social protection, market systems, and other development sectors in Bangladesh and regional contexts. Our work supports evidence-based planning, programme design, policy development, monitoring, evaluation, and strategic decision-making through quantitative, qualitative, and mixed-method research approaches tailored to the needs of government agencies, development partners, NGOs, academic institutions, and private sector organizations.',
'RMCL’s research practice goes beyond data collection by combining rigorous study design, field implementation, data quality assurance, advanced analysis, and decision-focused reporting. Our experience includes national and sub-national household surveys, KAP studies, needs assessments, operational and implementation research, social and behavioural studies, development research, market assessments, feasibility studies, and participatory research that help organizations identify needs, assess programme performance, understand population and stakeholder perspectives, and translate evidence into practical recommendations.',
  ],
  keyChallenges: [
    'Limited evidence for effective policy and programme planning',
    'Weak data quality and fragmented information systems',
    'Insufficient understanding of community needs and behavioural patterns',
    'Lack of reliable impact measurement mechanisms',
    'Underutilization of existing datasets for strategic decision-making',
  ],
  solutions: [
    { icon: 'ClipboardCheck', label: 'Baseline, midline, and endline studies' },
    { icon: 'Map', label: 'National and sub-national surveys' },
    { icon: 'HeartPulse', label: 'Public health and epidemiological research' },
    { icon: 'Users', label: 'Social and behavioural studies' },
    { icon: 'Search', label: 'Operational and implementation research' },
    { icon: 'TrendingUp', label: 'Market and feasibility studies' },
    { icon: 'Layers', label: 'Mixed-methods and participatory assessments' },
    { icon: 'BarChart3', label: 'Advanced statistical and thematic analysis' },
  ],
  coreStrengths: [
    'Large-scale field management experience',
    'Multidisciplinary research team',
    'Advanced analytics and visualization capacity',
    'Strong donor and government engagement experience',
    'High-quality reporting aligned with international standards',
  ],
  sidebar: {
    ctaTitle: 'Discuss your research assignment',
    ctaIntro:
      'Whether you need a study design, field research management, analytical framework, or publication-ready report, RMCL’s research team is ready to support evidence-driven decision-making.',
    relatedBlurb: {
      title: 'Evidence generation for programme design',
      body: 'RMCL supports institutions with rigorous research, data analysis, and evidence-based recommendations for policy and programme improvement.',
    },
    aboutNote:
      'RMCL has strong experience in large-scale field research, public health studies, social research, market assessments, and donor-facing analytical reporting across Bangladesh and regional contexts.',
  },
  ctaStrip: {
    heading: 'Commission research that informs policy and programme decisions',
    body: 'From national surveys to operational studies and mixed-methods assessments, RMCL supports the full evidence chain — design, field execution, analysis, and dissemination.',
  },
} as const
