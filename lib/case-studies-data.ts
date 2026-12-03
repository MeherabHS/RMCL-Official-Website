export interface CaseStudyServiceLink {
  title: string
  href: string
}

export interface CaseStudy {
  metadata: {
    title: string
    description: string
  }
  title: string
  shortTitle: string
  summary: string
  sector: string
  geography: string
  assignmentType: string
  clientType: string
  challenge: string[]
  rmclRole: string[]
  methodology: string[]
  keyActivities: string[]
  outputs: string[]
  valueDelivered: string[]
  relatedServices: CaseStudyServiceLink[]
}

export const caseStudiesBySlug = {
  'csec-baseline-study-bangladesh': {
    metadata: {
      title:
        'CSEC Baseline Study in Bangladesh | Research & Evaluation Case Study',
      description:
        'RMCL is implementing a mixed-method baseline assessment of the criminal justice system response to commercial sexual exploitation of children across four divisions of Bangladesh, combining case file review, surveys, KIIs, FGDs, and IDIs.',
    },

    title:
      'Baseline Assessment of the Criminal Justice System Response to CSEC in Bangladesh',

    shortTitle:
      'CSEC Baseline Study in Bangladesh',

    summary:
      'A large-scale mixed-method baseline assessment examining the criminal justice system response to commercial sexual exploitation of children and stakeholder confidence in the justice system across four divisions of Bangladesh.',

    sector:
      'Child Protection, Justice & Social Research',

    geography:
      'Dhaka, Khulna, Barishal and Mymensingh Divisions, Bangladesh',

    assignmentType:
      'Baseline Assessment / Mixed-Method Research',

    clientType:
      'International development organization',

    challenge: [
      'Generating credible baseline evidence across multiple justice-system stakeholder groups and geographically dispersed study locations.',
      'Collecting sensitive information while maintaining research ethics, safeguarding, confidentiality, and respondent protection.',
      'Integrating quantitative and qualitative evidence from different respondent groups and data sources into a coherent analytical framework.',
      'Maintaining consistent field implementation, supervision, quality assurance, and documentation across multiple divisions and districts.',
    ],

    rmclRole: [
      'Overall field research planning and implementation management.',
      'Development and operationalization of quantitative and qualitative data collection protocols.',
      'Coordination of case file review, survey, key informant interviews, focus group discussions, and in-depth interviews.',
      'Field team recruitment, training, supervision, and data quality assurance.',
      'Stakeholder coordination with relevant government, justice-sector, and institutional actors.',
      'Data management, quality review, analytical support, and reporting.',
    ],

    methodology: [
      'Mixed-method baseline assessment design.',
      'Structured case file review.',
      'Quantitative stakeholder survey.',
      'Key informant interviews with institutional and justice-system stakeholders.',
      'Focus group discussions with relevant respondent groups.',
      'In-depth interviews for contextual and experiential evidence.',
      'Triangulation of quantitative, qualitative, and documentary evidence.',
    ],

    keyActivities: [
      'Research protocol operationalization and field implementation planning.',
      'Development and refinement of study tools and field guidance.',
      'Training of research and field teams.',
      'Multi-division deployment and field supervision.',
      'Routine data quality monitoring and corrective feedback.',
      'Coordination of stakeholder access and field logistics.',
      'Secure management of study information and research documentation.',
      'Compilation and synthesis of evidence for baseline reporting.',
    ],

    outputs: [
      'Baseline evidence on the criminal justice system response to CSEC.',
      'Stakeholder confidence and perception data across study divisions.',
      'Structured case file review findings.',
      'Quantitative and qualitative research datasets.',
      'Field implementation and quality assurance documentation.',
      'Analytical findings to support future programme measurement and policy dialogue.',
    ],

    valueDelivered: [
      'Establishes a structured evidence baseline for future comparison and programme assessment.',
      'Combines multiple evidence sources to strengthen analytical credibility and triangulation.',
      'Provides geographically diverse findings across four divisions of Bangladesh.',
      'Demonstrates RMCL capacity to manage sensitive, complex, multi-method research assignments at scale.',
    ],

    relatedServices: [
      {
        title: 'Research Consulting Services',
        href: '/services/research',
      },
      {
        title: 'Monitoring & Evaluation Services',
        href: '/services/monitoring-evaluation',
      },
      {
        title: 'Baseline, Midline & Endline Assessments',
        href: '/service-lines/baseline-assessments',
      },
      {
        title: 'Survey & Data Collection Services',
        href: '/service-lines/survey-data-collection',
      },
    ],
  },

  'krishak-smart-card-policy-technical-assistance': {
    metadata: {
      title:
        'Krishak Smart Card Policy & Technical Assistance Case Study | RMCL',
      description:
        'RMCL provided policy, regulatory, operational, stakeholder engagement, and digital transformation support for the Krishak Smart Card initiative in Bangladesh.',
    },

    title:
      'Policy, Regulatory and Technical Assistance for the Krishak Smart Card Initiative',

    shortTitle:
      'Krishak Smart Card Policy & Technical Assistance',

    summary:
      'RMCL supported the development of policy, regulatory, operational, and strategic frameworks for a national smart farmer service initiative designed to strengthen digital agriculture and farmer-focused service delivery.',

    sector:
      'Agriculture, Digital Transformation & Public Policy',

    geography:
      'Bangladesh',

    assignmentType:
      'Policy Development / Technical Assistance',

    clientType:
      'Government agriculture programme',

    challenge: [
      'Translating a large-scale digital agriculture concept into practical policy, governance, and operational frameworks.',
      'Aligning farmer services, institutional responsibilities, data governance, digital financing, and technology requirements within one implementation model.',
      'Coordinating diverse government, private-sector, financial, technology, and agricultural stakeholders.',
      'Developing implementation mechanisms that could support scale, sustainability, accountability, and future system integration.',
    ],

    rmclRole: [
      'Policy and regulatory framework development.',
      'Strategic planning and operational framework design.',
      'Stakeholder engagement and consultation support.',
      'Development of data governance, privacy, and cybersecurity considerations.',
      'Assessment of digital service and technology requirements.',
      'Review of resource mobilization, financing, and sustainability options.',
      'Preparation of implementation protocols and strategic recommendations.',
    ],

    methodology: [
      'Policy and regulatory review.',
      'Institutional and stakeholder mapping.',
      'Comparative review of digital agriculture and smart-card practices.',
      'Stakeholder consultations and technical workshops.',
      'Operational process analysis.',
      'Technology, data governance, and cybersecurity assessment.',
      'Financing, sustainability, and implementation analysis.',
    ],

    keyActivities: [
      'Review of relevant agriculture, digital service, data, and regulatory frameworks.',
      'Assessment of operational requirements for smart farmer services.',
      'Development of stakeholder roles and coordination mechanisms.',
      'Analysis of digital financing and transaction requirements.',
      'Development of data-sharing, privacy, and cybersecurity frameworks.',
      'Assessment of technology architecture and implementation options.',
      'Preparation of strategic, operational, and sustainability recommendations.',
    ],

    outputs: [
      'Policy and regulatory framework recommendations.',
      'Strategic and operational implementation guidance.',
      'Data governance and privacy framework considerations.',
      'Cybersecurity and infrastructure security recommendations.',
      'Digital financing and transaction framework inputs.',
      'Stakeholder engagement and coordination framework.',
      'Implementation and sustainability recommendations.',
    ],

    valueDelivered: [
      'Connected policy, technology, governance, and implementation considerations within one strategic framework.',
      'Supported evidence-based planning for a complex national digital agriculture initiative.',
      'Strengthened alignment between institutional roles, farmer services, and digital delivery mechanisms.',
      'Demonstrated RMCL capability in combining agriculture advisory, policy development, and digital transformation support.',
    ],

    relatedServices: [
      {
        title: 'Policy Development & Strategic Advisory',
        href: '/services/policy-development-strategic-advisory',
      },
      {
        title: 'Technical Assistance & Project Management',
        href: '/services/technical-assistance-project-management',
      },
      {
        title: 'Agriculture & Rural Development Consulting',
        href: '/services/agriculture-rural-transformation',
      },
      {
        title: 'Digital Transformation & ICT Solutions',
        href: '/services/digital-transformation-ict-solutions',
      },
    ],
  },

  'hiv-key-population-research-bangladesh': {
    metadata: {
      title:
        'HIV & Key Population Research in Bangladesh | RMCL Case Study',
      description:
        'RMCL has supported HIV and key population research in Bangladesh involving mapping, field research, stakeholder engagement, data quality assurance, analysis, and evidence generation for public health planning.',
    },

    title:
      'HIV and Key Population Research for Evidence-Based Public Health Planning',

    shortTitle:
      'HIV & Key Population Research in Bangladesh',

    summary:
      'RMCL has supported complex public health research involving HIV, key populations, service mapping, field data collection, stakeholder engagement, data quality assurance, and analytical evidence for programme planning and service delivery.',

    sector:
      'Public Health, HIV & Epidemiological Research',

    geography:
      'Bangladesh',

    assignmentType:
      'Public Health Research / Mapping Study',

    clientType:
      'Public health and development sector stakeholders',

    challenge: [
      'Generating reliable evidence among populations and service environments that require careful field access, confidentiality, and ethical safeguards.',
      'Maintaining consistent research procedures across geographically dispersed study locations.',
      'Combining programme, service, geographic, and respondent-level evidence for planning purposes.',
      'Ensuring field data quality while managing complex respondent networks and stakeholder environments.',
    ],

    rmclRole: [
      'Research planning and field implementation.',
      'Stakeholder and site coordination.',
      'Field team training and supervision.',
      'Quantitative and qualitative data collection support.',
      'Data quality monitoring and validation.',
      'Mapping and analytical support.',
      'Evidence synthesis and reporting support.',
    ],

    methodology: [
      'Quantitative public health research.',
      'Key population and service mapping approaches.',
      'Structured interviews and survey methods.',
      'Stakeholder consultation.',
      'Geographic and service-access analysis.',
      'Data quality assurance and validation.',
      'Triangulation of field and programme information.',
    ],

    keyActivities: [
      'Study preparation and field protocol implementation.',
      'Coordination with public health and community stakeholders.',
      'Training and deployment of field research teams.',
      'Supervision of data collection activities.',
      'Routine review of completeness and consistency.',
      'Data cleaning and validation.',
      'Compilation of evidence for programme and public health decision-making.',
    ],

    outputs: [
      'Public health research datasets.',
      'Key population and service mapping evidence.',
      'Field implementation documentation.',
      'Data quality and validation outputs.',
      'Analytical findings for programme planning.',
      'Evidence supporting targeted public health interventions and service delivery.',
    ],

    valueDelivered: [
      'Strengthened the evidence base available for targeted HIV programming and service planning.',
      'Supported geographically informed understanding of populations and service environments.',
      'Applied structured quality assurance to sensitive and operationally complex research.',
      'Demonstrated RMCL capacity in large-scale public health and key population research.',
    ],

    relatedServices: [
      {
        title: 'Public Health Research & Epidemiology',
        href: '/services/public-health',
      },
      {
        title: 'Research Consulting Services',
        href: '/services/research',
      },
      {
        title: 'Survey & Data Collection Services',
        href: '/service-lines/survey-data-collection',
      },
      {
        title: 'Data Analytics & Reporting Services',
        href: '/services/data-analytics-reporting',
      },
    ],
  },

  'agriculture-baseline-survey-bangladesh': {
    metadata: {
      title:
        'Agriculture Baseline Survey in Bangladesh | RMCL Case Study',
      description:
        'RMCL has implemented agriculture baseline survey assignments in Bangladesh using household surveys, field supervision, data quality assurance, analytical review, and evidence generation for development programmes.',
    },

    title:
      'Agriculture Baseline Survey and Field Research in Bangladesh',

    shortTitle:
      'Agriculture Baseline Survey in Bangladesh',

    summary:
      'RMCL has implemented agricultural baseline survey assignments that generate reliable starting-point evidence for programme monitoring, evaluation, agricultural development planning, and future outcome measurement.',

    sector:
      'Agriculture, Livelihoods & Rural Development',

    geography:
      'Bangladesh',

    assignmentType:
      'Baseline Survey / Agricultural Research',

    clientType:
      'Development and agriculture programmes',

    challenge: [
      'Establishing reliable baseline values across diverse rural and agricultural settings.',
      'Managing seasonal variability, crop diversity, geographic access, and farmer recall during field data collection.',
      'Maintaining comparable survey procedures across dispersed programme locations.',
      'Producing clean and defensible baseline datasets that can support future midline and endline comparison.',
    ],

    rmclRole: [
      'Baseline research design and field implementation support.',
      'Survey instrument development and refinement.',
      'Enumerator training and field team deployment.',
      'Field supervision and quality assurance.',
      'Digital data collection and validation.',
      'Data cleaning and analytical review.',
      'Baseline reporting and evidence synthesis.',
    ],

    methodology: [
      'Probability-based household survey approaches.',
      'Agricultural production and livelihood modules.',
      'Structured farmer interviews.',
      'Digital field data collection.',
      'Supervisor review and back-checking.',
      'Data validation and consistency assessment.',
      'Baseline indicator analysis.',
    ],

    keyActivities: [
      'Survey planning and sampling support.',
      'Questionnaire development and field testing.',
      'Enumerator training.',
      'Multi-location field deployment.',
      'Routine supervision and quality monitoring.',
      'Data validation and cleaning.',
      'Assessment of baseline indicators.',
      'Documentation of field and methodological lessons.',
    ],

    outputs: [
      'Agriculture baseline datasets.',
      'Programme indicator baseline values.',
      'Field implementation and QA documentation.',
      'Cleaned and validated survey data.',
      'Baseline analytical findings.',
      'Evidence to support future programme monitoring and evaluation.',
    ],

    valueDelivered: [
      'Established credible starting-point evidence for future programme comparison.',
      'Strengthened the quality and usability of agricultural field data.',
      'Supported programme teams with structured evidence for planning and monitoring.',
      'Demonstrated RMCL capacity in rural field operations and agricultural research.',
    ],

    relatedServices: [
      {
        title: 'Agriculture & Rural Development Consulting',
        href: '/services/agriculture-rural-transformation',
      },
      {
        title: 'Baseline, Midline & Endline Assessments',
        href: '/service-lines/baseline-assessments',
      },
      {
        title: 'Survey & Data Collection Services',
        href: '/service-lines/survey-data-collection',
      },
      {
        title: 'Monitoring & Evaluation Services',
        href: '/services/monitoring-evaluation',
      },
    ],
  },

  'immunization-data-systems-bangladesh': {
    metadata: {
      title:
        'Immunization Data Systems & EPI Case Study in Bangladesh | RMCL',
      description:
        'RMCL has supported assessment of immunization data systems in Bangladesh through data quality review, workflow assessment, stakeholder consultation, digital reporting analysis, and evidence generation.',
    },

    title:
      'Strengthening Immunization Data Quality and EPI Reporting Systems in Bangladesh',

    shortTitle:
      'Immunization Data Systems & EPI',

    summary:
      'RMCL applied research, data quality assessment, stakeholder consultation, and digital reporting analysis to examine immunization data workflows and identify opportunities to strengthen monitoring and decision-making.',

    sector:
      'Public Health, Immunization & Health Information Systems',

    geography:
      'Bangladesh',

    assignmentType:
      'Data Systems Assessment / Public Health Research',

    clientType:
      'Public health programme stakeholders',

    challenge: [
      'Maintaining data accuracy and consistency across facility, district, and higher-level reporting systems.',
      'Identifying weaknesses in routine data flow, aggregation, validation, and reporting processes.',
      'Understanding how digital and paper-based systems interact within operational immunization programmes.',
      'Translating data quality findings into practical recommendations for programme monitoring and management.',
    ],

    rmclRole: [
      'Assessment of routine immunization data and reporting workflows.',
      'Review of facility and programme-level records.',
      'Stakeholder consultation and operational process assessment.',
      'Data quality review and comparative analysis.',
      'Assessment of digital reporting configurations and data flows.',
      'Synthesis of findings and recommendations.',
    ],

    methodology: [
      'Routine data quality assessment.',
      'Review of facility registers and aggregated reporting records.',
      'Direct observation of reporting workflows.',
      'Stakeholder interviews and consultations.',
      'Digital reporting system review.',
      'Comparison of reporting patterns across implementation settings.',
      'Triangulation of documentary, operational, and stakeholder evidence.',
    ],

    keyActivities: [
      'Review of routine EPI records and data flows.',
      'Assessment of reporting and aggregation processes.',
      'Consultation with facility, district, and programme stakeholders.',
      'Identification of recurring data quality issues.',
      'Review of digital reporting system configuration.',
      'Comparison of reporting practices across different settings.',
      'Development of practical data-system improvement recommendations.',
    ],

    outputs: [
      'Assessment of immunization reporting workflows.',
      'Identification of data quality and process gaps.',
      'Analysis of digital and routine reporting practices.',
      'Stakeholder-informed findings.',
      'Recommendations for improved monitoring and data use.',
      'Evidence supporting stronger health information and immunization systems.',
    ],

    valueDelivered: [
      'Connected data quality findings with operational reporting practices.',
      'Supported identification of practical improvements for immunization monitoring systems.',
      'Strengthened understanding of how routine data systems affect programme decision-making.',
      'Demonstrated RMCL capability across public health research, analytics, M&E, and digital systems.',
    ],

    relatedServices: [
      {
        title: 'Public Health Research & Epidemiology',
        href: '/services/public-health',
      },
      {
        title: 'Data Analytics & Reporting Services',
        href: '/services/data-analytics-reporting',
      },
      {
        title: 'Monitoring & Evaluation Services',
        href: '/services/monitoring-evaluation',
      },
      {
        title: 'Digital Transformation & ICT Solutions',
        href: '/services/digital-transformation-ict-solutions',
      },
    ],
  },
} as const satisfies Record<string, CaseStudy>

export type CaseStudySlug = keyof typeof caseStudiesBySlug

export function getCaseStudyBySlug(
  slug: string,
): CaseStudy | undefined {
  return caseStudiesBySlug[slug as CaseStudySlug]
}

export function getAllCaseStudySlugs(): string[] {
  return Object.keys(caseStudiesBySlug)
}

export function getAllCaseStudies() {
  return Object.entries(caseStudiesBySlug).map(([slug, study]) => ({
    slug,
    ...study,
  }))
}