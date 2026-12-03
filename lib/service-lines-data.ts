/**
 * Service-line deep content for `/service-lines/[slug]` (homepage Services tiles).
 * Practice-area pages remain under `/services/[slug]` from `services-data.ts`.
 */
import type { ServiceLine } from '@/types'

export const serviceLinesBySlug = {
  'baseline-assessments': {
    metadata: {
      title:
        'Baseline, Midline & Endline Assessment Services in Bangladesh',
      description:
        'RMCL provides baseline, midline, and endline assessment services in Bangladesh, including survey design, field data collection, programme evaluation, outcome measurement, data analysis, reporting, and evidence generation for donor-funded and development programmes.',
    },

    title:
      'Baseline, Midline & Endline Assessment Services in Bangladesh',

    description:
      'RMCL delivers comparable baseline, midline, and endline assessments that protect indicator integrity across rounds — supporting credible attribution dialogue for donors, governments, and implementing partners.',

    overviewParagraphs: [
      'Credible impact dialogue depends on comparable measurement. RMCL designs assessment programmes so instruments, sampling approaches, field protocols, and data processing rules support defensible trend comparison — while remaining practical for government systems and partner capacities.',
      'Our teams manage the full chain: pre-analysis plans, enumerator training, supervision architecture, real-time quality checks, non-response diagnostics, weighting decisions, and documentation suitable for independent review. Where ethics and safeguarding risks exist, we align protocols to national standards and donor safeguarding expectations.',
      'Across agriculture, health, social protection, and governance-linked programmes, RMCL has supported assessment cycles that must withstand scrutiny during mid-term reviews, impact evaluations, and results-based financing discussions — emphasising transparency, reproducibility, and institutional learning.',
    ],

    coreServices: [
      {
        icon: 'ClipboardCheck',
        label: 'Assessment design & pre-analysis documentation',
      },
      {
        icon: 'Microscope',
        label: 'Instrument harmonisation across rounds',
      },
      {
        icon: 'Users',
        label: 'Enumerator training, supervision & back-checking',
      },
      {
        icon: 'Database',
        label: 'Field data workflows, validation & secure handling',
      },
      {
        icon: 'BarChart3',
        label: 'Weighting, estimation & comparability analysis',
      },
      {
        icon: 'Search',
        label: 'QA audits & independent verification support',
      },
      {
        icon: 'Map',
        label: 'Geospatial / cluster designs where required',
      },
      {
        icon: 'BookOpen',
        label: 'Reporting, briefs & learning workshops with partners',
      },
    ],

    projectTypes: [
      'Project-level baseline/midline/endline survey programmes',
      'Sector-wide baseline assessments supporting national strategies',
      'Panel and repeated cross-section designs for trend estimation',
      'Rapid midline pulse surveys for adaptive management',
      'Independent QA partner roles for large third-party survey operations',
      'Data comparability diagnostics during programme redesign cycles',
      'Institutional handover of survey assets to national statistical systems',
    ],

    valueProps: [
      'Rigorous comparability discipline — protecting the integrity of trend claims.',
      'Field operations leadership suitable for national-scale survey logistics.',
      'Documentation packages designed for evaluation scrutiny and audit dialogue.',
      'Partner-friendly learning approach: building national capacity where requested.',
    ],

    sidebar: {
      ctaTitle: 'Protect comparability across assessment rounds',
      ctaIntro:
        'Share your indicators, timelines, and evaluation architecture — RMCL can structure an assessment programme with QA baked in.',
      relatedInsight: {
        href: '/insights/agriculture-baseline-study-lessons-learned',
        title: 'Agriculture Baseline Study: Lessons Learned',
        description:
          'Field and analytical lessons relevant to baseline/midline/endline execution.',
      },
      aboutNote:
        'RMCL understands that baseline cycles often set the evidentiary foundation for years of programme dialogue — quality is the strategic asset.',
    },

    ctaStrip: {
      heading:
        'Make your next assessment round audit-ready and decision-useful',
      body:
        'RMCL supports end-to-end baseline/midline/endline programmes with QA discipline and clear documentation for partners.',
    },
  },

  'survey-data-collection': {
    metadata: {
      title:
        'Survey & Data Collection Services in Bangladesh',
      description:
        'RMCL provides survey and data collection services in Bangladesh, including questionnaire design, digital data collection, field team management, quality assurance, data validation, cleaning, and reporting for research, evaluation, and development programmes.',
    },

    title:
      'Survey & Data Collection Services in Bangladesh',

    description:
      'RMCL provides end-to-end survey and data collection support for research, evaluation, public health, development, and institutional assignments across Bangladesh, combining rigorous field protocols, digital tools, supervision, quality assurance, and reliable data management.',

    overviewParagraphs: [
      'RMCL supports governments, development partners, NGOs, universities, research institutions, and private-sector organizations with survey design and field data collection services for national, sub-national, and project-level assignments.',
      'Our field implementation approach combines questionnaire development, sampling support, enumerator recruitment and training, digital data collection, supervision, back-checking, real-time quality monitoring, data validation, and secure data management to support reliable and decision-ready datasets.',
      'RMCL has experience managing quantitative and mixed-method field research across public health, agriculture, livelihoods, social protection, governance, education, climate, and other development sectors, with an emphasis on data quality, ethical field practice, documentation, and operational accountability.',
    ],

    coreServices: [
      {
        icon: 'ClipboardCheck',
        label: 'Questionnaire and survey instrument design',
      },
      {
        icon: 'Users',
        label: 'Enumerator recruitment, training & field deployment',
      },
      {
        icon: 'Database',
        label: 'Digital data collection & secure data management',
      },
      {
        icon: 'Search',
        label: 'Field supervision, back-checking & quality assurance',
      },
      {
        icon: 'Map',
        label: 'National and sub-national field implementation',
      },
      {
        icon: 'BarChart3',
        label: 'Data validation, cleaning & consistency checks',
      },
      {
        icon: 'ShieldCheck',
        label: 'Research ethics, safeguarding & secure handling',
      },
      {
        icon: 'BookOpen',
        label: 'Survey reporting & analytical data preparation',
      },
    ],

    projectTypes: [
      'Household and population surveys',
      'Baseline, midline, and endline data collection',
      'Public health and epidemiological surveys',
      'Beneficiary and stakeholder surveys',
      'Institutional and facility assessments',
      'Market, agriculture, and livelihood surveys',
      'Rapid assessments and verification exercises',
      'Large-scale digital field data collection programmes',
    ],

    valueProps: [
      'Experienced field management for complex and geographically distributed survey assignments.',
      'Digital data collection workflows with real-time validation and quality monitoring.',
      'Structured supervision, back-checking, and documentation for accountable field implementation.',
      'Integrated support from questionnaire design through cleaned, analysis-ready datasets.',
    ],

    sidebar: {
      ctaTitle:
        'Plan your survey and field data collection assignment',
      ctaIntro:
        'Share your study objectives, sample requirements, geography, timeline, and data collection needs — RMCL can support the full field implementation cycle.',
      relatedInsight: {
        href: '/insights/data-quality-challenges-in-national-surveys',
        title: 'Data Quality Challenges in National Surveys',
        description:
          'Practical lessons for strengthening field implementation, validation, and survey data quality.',
      },
      aboutNote:
        'RMCL combines research design, field operations, digital data collection, quality assurance, and analytical capacity to support reliable survey implementation across Bangladesh.',
    },

    ctaStrip: {
      heading:
        'Collect reliable data with field systems designed for quality',
      body:
        'RMCL supports survey design, field deployment, digital data collection, supervision, validation, and delivery of analysis-ready datasets.',
    },
  },

  'feasibility-market-assessments': {
    metadata: {
      title:
        'Feasibility Studies & Market Assessment Services in Bangladesh',
      description:
        'RMCL provides feasibility study and market assessment services in Bangladesh, including market research, demand assessment, stakeholder analysis, operational feasibility, institutional assessment, financial analysis, and evidence for investment and programme decisions.',
    },

    title:
      'Feasibility Studies & Market Assessment Services in Bangladesh',

    description:
      'RMCL helps development partners, government agencies, NGOs, businesses, and investors assess whether proposed programmes, services, investments, and market opportunities are viable, practical, sustainable, and supported by credible evidence.',

    overviewParagraphs: [
      'RMCL conducts feasibility studies and market assessments to support evidence-based decisions before significant resources are committed to a new programme, service, investment, expansion, or institutional initiative.',
      'Our approach combines secondary research, stakeholder consultation, primary data collection, market and demand analysis, institutional assessment, operational review, financial considerations, risk analysis, and implementation planning. The methodology is tailored to the decision that the client needs to make rather than applying a single standard feasibility template.',
      'Assignments may examine development interventions, service delivery models, business opportunities, social enterprises, agricultural value chains, health services, digital systems, institutional programmes, or other initiatives where decision-makers require a clear understanding of demand, capacity, constraints, risks, costs, and implementation options.',
    ],

    coreServices: [
      {
        icon: 'Search',
        label: 'Feasibility research & evidence review',
      },
      {
        icon: 'BarChart3',
        label: 'Market size, demand & opportunity assessment',
      },
      {
        icon: 'Users',
        label: 'Stakeholder, customer & beneficiary consultation',
      },
      {
        icon: 'ClipboardCheck',
        label: 'Operational & implementation feasibility',
      },
      {
        icon: 'Database',
        label: 'Primary data collection & market intelligence',
      },
      {
        icon: 'Microscope',
        label: 'Institutional capacity & readiness assessment',
      },
      {
        icon: 'ShieldCheck',
        label: 'Risk, constraint & sustainability analysis',
      },
      {
        icon: 'BookOpen',
        label: 'Business cases, recommendations & implementation roadmaps',
      },
    ],

    projectTypes: [
      'Programme and project feasibility studies',
      'Market opportunity and demand assessments',
      'Institutional and organizational feasibility assessments',
      'New service or programme expansion studies',
      'Agricultural and livelihood market assessments',
      'Health and social-sector feasibility studies',
      'Technology and digital service feasibility assessments',
      'Investment and business case studies',
    ],

    valueProps: [
      'Decision-focused studies designed around the client’s actual investment or programme question.',
      'Integrated qualitative, quantitative, market, institutional, and operational evidence.',
      'Independent assessment of risks, constraints, opportunities, and implementation readiness.',
      'Clear recommendations that translate findings into practical go, modify, phase, or no-go decisions.',
    ],

    sidebar: {
      ctaTitle:
        'Assess feasibility before committing major resources',
      ctaIntro:
        'Share your proposed programme, investment, market opportunity, or service model — RMCL can structure an evidence-based feasibility and market assessment.',
      relatedInsight: {
        href: '/insights/agriculture-baseline-study-lessons-learned',
        title: 'Agriculture Baseline Study: Lessons Learned',
        description:
          'Research and field lessons relevant to evidence-based programme and market assessment.',
      },
      aboutNote:
        'RMCL combines research, market analysis, field data collection, institutional assessment, and strategic advisory expertise to support practical investment and programme decisions.',
    },

    ctaStrip: {
      heading:
        'Turn uncertainty into an evidence-based investment or programme decision',
      body:
        'RMCL provides feasibility studies and market assessments that clarify demand, readiness, risks, opportunities, and practical implementation options.',
    },
  },


  'third-party-monitoring': {
    metadata: {
      title:
        'Third-Party Monitoring Services in Bangladesh',
      description:
        'RMCL provides independent third-party monitoring services in Bangladesh, including field verification, beneficiary monitoring, infrastructure and activity verification, data quality checks, compliance monitoring, perception surveys, reporting, and implementation oversight for development programmes.',
    },

    title:
      'Third-Party Monitoring Services in Bangladesh',

    description:
      'RMCL provides independent third-party monitoring services for governments, development partners, NGOs, and donor-funded programmes, combining field verification, beneficiary feedback, implementation monitoring, data quality assurance, evidence review, and structured reporting.',

    overviewParagraphs: [
      'Independent third-party monitoring helps programme owners verify whether activities, outputs, services, infrastructure, and beneficiary-level results are being delivered as reported. RMCL provides objective monitoring support across geographically distributed and operationally complex programmes in Bangladesh.',
      'Our approach combines document review, monitoring framework development, site visits, physical and activity verification, beneficiary interviews, perception surveys, observation, photographic or geospatial evidence where appropriate, data validation, and structured reporting. Monitoring tools and verification protocols are tailored to programme indicators, contractual commitments, safeguards, and implementation risks.',
      'RMCL integrates field operations, monitoring and evaluation expertise, survey capacity, digital data collection, data analytics, and quality assurance to provide clients with timely evidence on implementation progress, discrepancies, emerging risks, service quality, and corrective-action priorities.',
    ],

    coreServices: [
      {
        icon: 'ClipboardCheck',
        label: 'Independent programme & activity verification',
      },
      {
        icon: 'Map',
        label: 'Field visits, site verification & geographic monitoring',
      },
      {
        icon: 'Users',
        label: 'Beneficiary interviews & perception surveys',
      },
      {
        icon: 'Search',
        label: 'Output, service & infrastructure verification',
      },
      {
        icon: 'Database',
        label: 'Digital monitoring data collection & validation',
      },
      {
        icon: 'ShieldCheck',
        label: 'Compliance, safeguards & implementation checks',
      },
      {
        icon: 'BarChart3',
        label: 'Monitoring analytics, exception analysis & dashboards',
      },
      {
        icon: 'BookOpen',
        label: 'Independent monitoring reports & corrective recommendations',
      },
    ],

    projectTypes: [
      'Independent third-party monitoring of donor-funded programmes',
      'Field verification of programme activities and reported outputs',
      'Beneficiary monitoring and perception surveys',
      'Infrastructure and service-delivery verification',
      'Social protection and community programme monitoring',
      'Public health, agriculture, livelihood and education programme verification',
      'Safeguard, compliance and implementation monitoring',
      'Rapid verification and exception-monitoring assignments',
    ],

    valueProps: [
      'Independent evidence that strengthens accountability between funders, implementers, and programme stakeholders.',
      'Strong field operations capacity for geographically distributed monitoring assignments.',
      'Integrated verification, survey, digital data collection, analytics, and reporting capability.',
      'Clear identification of implementation gaps, discrepancies, risks, and corrective-action priorities.',
    ],

    sidebar: {
      ctaTitle:
        'Strengthen programme accountability with independent monitoring',
      ctaIntro:
        'Share your programme indicators, locations, implementation structure, and verification requirements — RMCL can develop an independent third-party monitoring framework.',
      relatedInsight: {
        href: '/insights/data-quality-challenges-in-national-surveys',
        title: 'Data Quality Challenges in National Surveys',
        description:
          'Lessons on independent field verification, validation, supervision, and evidence quality.',
      },
      aboutNote:
        'RMCL combines monitoring and evaluation, field research, data quality assurance, survey implementation, and analytical expertise to provide credible independent programme verification.',
    },

    ctaStrip: {
      heading:
        'Verify implementation independently and identify problems early',
      body:
        'RMCL provides third-party monitoring that converts field evidence, beneficiary feedback, verification findings, and implementation data into actionable programme oversight.',
    },
  },
} as const satisfies Record<string, ServiceLine>
export type ServiceLineSlug = keyof typeof serviceLinesBySlug

export function getServiceLineBySlug(
  slug: string,
): ServiceLine | undefined {
  return serviceLinesBySlug[slug as ServiceLineSlug]
}



export function getAllServiceLineSlugs(): string[] {
  return Object.keys(serviceLinesBySlug)
}
