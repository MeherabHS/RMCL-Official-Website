/**
 * The nine reports (once CMS posts on the old site), restructured into the case-study layout (see the Krishok Smart Card case study),
 * keyed by post slug. Source: each post's text on the live site, fetched 10 Dec 2026. "role" and "examined"
 * are RMCL's own lists, word for word; the other sections regroup sentences from each post's overview and
 * closing paragraphs. Nothing is added beyond the posts and the report covers (dates, clients: ./study-facts.ts).
 * The one correction: the farmers' card scale is about 22 million farmer families (verified, see study-facts.ts).
 *
 * This file IS the content: edit it to change a report page. To add a report, add an entry (its key is the
 * URL slug, /insights/<slug>), put its cover in public/uploads, add its facts to ./study-facts.ts, and rebuild.
 */
export type ReportStudy = {
  /** Sector label: the "Sector:" prefix of the live title */
  kind: string
  shortTitle: string
  summary: string
  cover: string
  challenge: string[]
  role: string[]
  method: string[]
  /** Section 04: what the study examined (or the guideline covers, the platform integrates) */
  examinedTitle: [string, string]
  examined: string[]
  outputs: string[]
  value: string[]
  relatedServices: { title: string; href: string }[]
}

const S = {
  research: { title: 'Research Consulting Services', href: '/services/research' },
  me: { title: 'Monitoring & Evaluation', href: '/services/monitoring-evaluation' },
  evaluation: { title: 'Independent Programme Evaluation', href: '/services/evaluation' },
  health: { title: 'Public Health Research & Epidemiology', href: '/services/public-health' },
  data: { title: 'Data Analytics & Reporting', href: '/services/data-analytics-reporting' },
  policy: { title: 'Policy & Strategic Advisory', href: '/services/policy-development-strategic-advisory' },
  ta: { title: 'Technical Assistance & Project Management', href: '/services/technical-assistance-project-management' },
  digital: { title: 'Digital Transformation & ICT Solutions', href: '/services/digital-transformation-ict-solutions' },
  agriculture: { title: 'Agriculture & Rural Transformation', href: '/services/agriculture-rural-transformation' },
  livelihood: { title: 'Livelihood & Economic Resilience', href: '/services/livelihood' },
  gender: { title: 'Gender, Equity & Social Inclusion', href: '/services/gender-equity' },
  education: { title: 'Education, TVET & Skills', href: '/services/education-tvet-skills' },
  survey: { title: 'Survey & Data Collection', href: '/service-lines/survey-data-collection' },
  baseline: { title: 'Baseline, Midline & Endline Assessments', href: '/service-lines/baseline-assessments' },
}

export const REPORT_STUDIES: Record<string, ReportStudy> = {
  'agriculture-national-farmers-needs-assessment-for-digital-transformation': {
    kind: 'Agriculture',
    shortTitle: 'National Farmers’ Needs Assessment for Digital Transformation',
    summary:
      'A nationwide background research and farmers’ needs assessment for the Krishok Smart Card (KSC), the World Bank-supported PARTNER initiative of the Department of Agricultural Extension targeting about 22 million farmer families.',
    cover: '/uploads/1778602209158-7db3711538eeebc93b82c2ee.jpeg',
    challenge: [
      'Assessing the feasibility and operational challenges of a secure, integrated agricultural service platform at national scale.',
      'Understanding farmers’ digital readiness, infrastructure requirements and stakeholder expectations.',
      'Reviewing the policy environment needed for a technology-enabled agricultural service ecosystem.',
      'Strengthening service delivery, financial inclusion, subsidy management and farmers’ access to government services.',
    ],
    role: [
      'Nationwide mixed-method research design and implementation',
      'Farmers’ needs assessment and digital readiness analysis',
      'Quantitative surveys and qualitative stakeholder consultations',
      'Agricultural service and subsidy access assessment',
      'Technology infrastructure and interoperability analysis',
      'Financial inclusion and digital payment ecosystem assessment',
      'Policy, regulatory, and governance framework review',
      'Data analytics, strategic reporting, and implementation recommendations',
    ],
    method: [
      'Quantitative surveys with farmers across multiple agricultural regions.',
      'Qualitative consultations with government officials, ICT experts, financial institutions, NGOs, development partners, extension workers and agricultural stakeholders, including the Food and Agriculture Organization (FAO).',
      'Review of national and international frameworks: digital security standards, agricultural policies, financial inclusion strategies, interoperability requirements and smart card governance.',
    ],
    examinedTitle: ['Key', 'findings'],
    examined: [
      'Challenges in digital literacy, internet connectivity, financial access, cybersecurity risks and infrastructure in rural agricultural communities',
      'Farmers strongly preferred hybrid smart cards with offline functionality and simplified access, given limited smartphone ownership and digital literacy',
      'The need for cloud-based architecture, national identity verification, real-time monitoring, secure authentication and interoperability with banking and government platforms',
    ],
    outputs: [
      'Background Research on Operationalization of the Krishak Smart Card (KSC), February 2025.',
      'Recommendations on secure cloud-based agricultural data ecosystems and integration with National ID and financial systems.',
      'Recommendations on cybersecurity, data privacy and governance frameworks, digital literacy and farmer capacity building, and inclusive service delivery for rural and marginalised farmers.',
      'A strategic roadmap with monitoring, evaluation and phased implementation strategies.',
    ],
    value: [
      'Informed the KSC initiative’s policy frameworks, digital infrastructure design, operational planning, stakeholder engagement and implementation roadmaps',
      'Brought farmers’ own needs, such as offline use and simple access, into the evidence for the platform’s design',
      'Supported sustainable implementation and compliance through the regulatory and governance review',
    ],
    relatedServices: [S.agriculture, S.research, S.digital],
  },

  'technology-advisory-develop-policy-and-guidelines-for-22-million-farmers-card-initiative': {
    kind: 'Technology Advisory',
    shortTitle: 'Policy and Guidelines for the 22 Million Farmers’ Card Initiative',
    summary:
      'Policy, regulatory and technical frameworks for the Krishok Smart Card (KSC), the World Bank-supported PARTNER initiative of the Department of Agricultural Extension for about 22 million farmer families.',
    cover: '/uploads/1778601829544-9b995e150fcc22433d892948.jpeg',
    challenge: [
      'Operationalising one of the largest digital transformation programmes in Bangladesh’s agricultural sector.',
      'Building a secure, integrated, technology-enabled ecosystem for about 22 million farmer families.',
      'Strengthening digital agricultural services, financial inclusion and subsidy and support management.',
      'Enabling evidence-based agricultural governance through integrated data systems and modern digital infrastructure.',
    ],
    role: [
      'Development of the Farmer’s Card Policy',
      'Development of regulatory frameworks for digital agricultural governance',
      'Big data repository and data management guidelines',
      'Technical aspects of the Farmer’s Card',
      'Stakeholder mapping and engagement strategies',
      'Digital financing and interoperability framework recommendations',
      'Data security, privacy, and access governance structures',
      'Strategic implementation and operationalization planning',
      'Technical documentation for scalable and sustainable system deployment',
    ],
    method: [
      'Policy development, regulatory framework preparation and strategic planning.',
      'Stakeholder mapping and engagement.',
      'Big data management architecture: a centralised data lake and analytics platform.',
      'Analytics design using artificial intelligence (AI), machine learning (ML) and business intelligence (BI) systems.',
    ],
    examinedTitle: ['Data the platform', 'integrates'],
    examined: [
      'Farmer profiles',
      'Land ownership records',
      'Crop production data',
      'Agricultural input usage',
      'Weather and climate information',
      'Subsidy records',
      'IoT sensor data',
      'Financial transactions',
      'Market systems',
    ],
    outputs: [
      'Farmer’s Card Policy.',
      'Guidelines for Big Data Management on KDFS Data Repository, March 2025.',
      'Regulatory frameworks for digital agricultural governance, and digital financing and interoperability recommendations.',
      'Technical documentation for scalable and sustainable system deployment.',
    ],
    value: [
      'A structured framework for secure agricultural data integration, storage, analytics, interoperability and decision-making',
      'A platform designed for predictive agricultural planning, targeted subsidy management, climate-resilient farming and evidence-based policy',
      'Expected to strengthen transparency, operational efficiency, targeted support and resilience in Bangladesh’s agricultural sector',
    ],
    relatedServices: [S.policy, S.digital, S.ta],
  },

  'prevalence-study-nationwide-drug-abuse-and-associated-factors-study-in-bangladesh': {
    kind: 'Prevalence Study',
    shortTitle: 'Nationwide Drug Abuse and Associated Factors Study',
    summary:
      'A nationwide study for the Department of Narcotics Control, with Bangladesh Medical University, estimating the number and categories of people who use drugs in Bangladesh and the factors associated with drug use.',
    cover: '/uploads/1778599828424-fd6c9560d9c2e568a3c57e69.jpeg',
    challenge: [
      'Generating national evidence on the prevalence, patterns and categories of drug use in Bangladesh.',
      'Understanding the factors that contribute to drug use.',
      'Covering diverse populations in urban, rural and high-risk settings to show the scale and complexity of substance use.',
      'Supporting policy and the national response on prevention, treatment, rehabilitation and law enforcement.',
    ],
    role: [
      'Nationwide survey design and methodological framework development',
      'Sampling strategy and field implementation planning',
      'Development of digital data collection systems and quality assurance protocols',
      'Large-scale field coordination and supervision',
      'Data management, statistical analysis, and prevalence estimation',
      'Qualitative and quantitative evidence generation',
      'Stakeholder consultation and dissemination support',
    ],
    method: [
      'Nationally representative survey design and sampling strategy.',
      'Digital survey systems with quality assurance protocols.',
      'Large multidisciplinary field teams across multiple districts and vulnerable settings.',
      'Qualitative and quantitative evidence, statistical analysis and prevalence estimation.',
    ],
    examinedTitle: ['What the study', 'examined'],
    examined: [
      'Estimated prevalence of drug use in Bangladesh',
      'Categories and patterns of substance use',
      'Geographic and demographic distribution of drug use',
      'Initiation pathways and behavioral risk factors',
      'Social, economic, and mental health-related contributing factors',
      'Access to treatment, rehabilitation, and support services',
      'Emerging trends and vulnerabilities among high-risk populations',
    ],
    outputs: [
      'Estimation of the Number and Category of Persons Abusing Drugs and Associated Factors: A Nationwide Study in Bangladesh, June 2025.',
      'Nationally representative evidence on drug use prevalence, categories, patterns and distribution.',
      'Evidence on initiation pathways, risk factors and access to treatment and rehabilitation.',
      'Stakeholder consultation and dissemination support.',
    ],
    value: [
      'Strengthened the evidence base for drug control and public health policy decisions in Bangladesh',
      'Strategic insights for national demand reduction, rehabilitation planning, harm reduction and youth-focused prevention',
      'Support for coordination among government and development partners',
    ],
    relatedServices: [S.health, S.research, S.data],
  },

  'hidden-population-rsra-among-people-who-inject-drugs-pwids-and-female-sex-workers-fsws': {
    kind: 'Hidden Population',
    shortTitle: 'Rapid Situation and Response Assessment among PWIDs and FSWs',
    summary:
      'A 14-district assessment for Save the Children of HIV-related vulnerabilities, risk behaviours and service access among people who inject drugs (PWIDs) and female sex workers (FSWs).',
    cover: '/uploads/1778601329172-bfecd21c6ef4af0f4ac82a90.jpeg',
    challenge: [
      'Generating evidence on HIV-related vulnerabilities, risk behaviours, service access and health-seeking among key populations in marginalised, hard-to-reach settings.',
      'Identifying behavioural, structural and service-related barriers to healthcare, prevention and community support.',
      'Supporting HIV prevention, harm reduction and public health programming aligned with national HIV priorities.',
      'Researching safely among hidden and stigmatised populations.',
    ],
    role: [
      'Rapid assessment design and methodological framework development',
      'Hidden population mapping and hotspot identification',
      'Development of sensitive and ethical data collection tools',
      'Large-scale field implementation across multiple districts',
      'Qualitative and quantitative data collection',
      'GIS-supported service and hotspot mapping',
      'Data management, advanced analytics, and reporting',
      'Evidence generation for HIV programming and strategic response planning',
    ],
    method: [
      'Mixed methods: quantitative surveys and qualitative assessments.',
      'Hotspot mapping and GIS-supported service mapping.',
      'Document review.',
      'Trained teams working under strict confidentiality, safeguarding and Do No Harm principles, with trust-building and sensitive interviewing.',
    ],
    examinedTitle: ['What the assessment', 'explored'],
    examined: [
      'HIV-related risk behaviors and vulnerabilities',
      'Drug use patterns and injecting practices among PWIDs',
      'Sexual and reproductive health vulnerabilities among FSWs',
      'Access to HIV prevention, testing, treatment, and harm reduction services',
      'Service delivery gaps and barriers to healthcare access',
      'Violence, stigma, discrimination, and social exclusion',
      'Community support systems and institutional response mechanisms',
    ],
    outputs: [
      'Rapid Situation and Response Assessment among People Who Inject Drugs and Female Sex Workers in 14 Districts of Bangladesh, December 2024.',
      'Hotspot and GIS-supported service maps.',
      'Recommendations to improve service accessibility, strengthen community-based responses and enhance referral systems.',
    ],
    value: [
      'Strengthened evidence-based HIV prevention strategies and harm reduction programming for key populations',
      'Support for integrated HIV and public health programming in Bangladesh',
    ],
    relatedServices: [S.health, S.research, S.survey],
  },

  'health-systems-guideline-for-prison-health-interventions-in-bangladesh': {
    kind: 'Health Systems',
    shortTitle: 'Guideline for Prison Health Interventions in Bangladesh',
    summary:
      'A national guideline for the Department of Prisons, Ministry of Home Affairs: standardised, rights-based operational guidance for health services in prisons across Bangladesh.',
    cover: '/uploads/1778601560225-506794a6972ad7feb3be54be.jpeg',
    challenge: [
      'Strengthening prison health systems and healthcare delivery inside correctional facilities.',
      'Responding to communicable diseases, mental health conditions, substance use disorders, non-communicable diseases and emergency care needs.',
      'Improving coordination between prison administration, healthcare providers and national health systems.',
      'Promoting equitable access to healthcare for incarcerated people.',
    ],
    role: [
      'Development of policy and operational guideline frameworks',
      'Health systems assessment and service delivery analysis',
      'Review of national and international prison health standards',
      'Stakeholder consultations and institutional coordination',
      'Development of service protocols and implementation guidance',
      'Health governance and referral system recommendations',
      'Strategic recommendations for strengthening prison healthcare services',
    ],
    method: [
      'Evidence-based, participatory guideline development.',
      'Review of national and international prison health standards.',
      'Engagement with prison authorities, public health experts, healthcare professionals, policymakers and other stakeholders.',
      'Health systems assessment integrating public health principles and correctional health standards.',
    ],
    examinedTitle: ['Themes the guideline', 'covers'],
    examined: [
      'Prison healthcare governance and service delivery mechanisms',
      'Primary healthcare and preventive services within prisons',
      'Mental health and psychosocial support systems',
      'Infectious disease prevention and management',
      'Substance use, rehabilitation, and harm reduction approaches',
      'Referral pathways and emergency healthcare systems',
      'Health information management and reporting structures',
      'Human rights, ethics, and health equity considerations',
    ],
    outputs: [
      'Guideline for Prison Health Interventions in Bangladesh, March 2025.',
      'Service protocols and implementation guidance.',
      'Health governance and referral system recommendations.',
      'Strategic recommendations for strengthening prison healthcare services.',
    ],
    value: [
      'Improved policy direction, institutional coordination and standardised healthcare practice in prisons',
      'Better access to quality health services for incarcerated populations',
      'Support for national priorities on public health, human rights, rehabilitation and social protection',
    ],
    relatedServices: [S.health, S.policy, S.ta],
  },

  'public-health-urban-health-facility-survey-in-bangladesh': {
    kind: 'Public Health',
    shortTitle: 'Urban Health Facility Survey in Bangladesh',
    summary:
      'A nationwide assessment under UPHCSDP-II of public, private, NGO and community health facilities in city corporations and municipalities: their distribution, functionality, service readiness and operational capacity.',
    cover: '/uploads/1778598962982-d384f24d361a9e42a340d44a.jpeg',
    challenge: [
      'Generating comprehensive evidence on the status, distribution, functionality and service readiness of urban health facilities.',
      'Covering public, private, NGO and community-based facilities across city corporations and municipalities.',
      'Informing urban health planning and reforms under UPHCSDP-II.',
    ],
    role: [
      'Survey design and methodological framework development',
      'Development of digital data collection systems and tools',
      'Large-scale field implementation and supervision',
      'GIS-supported facility mapping and verification',
      'Health facility infrastructure and service readiness assessment',
      'Data management, quality assurance, and analytics',
      'Evidence generation for urban health planning and policy support',
    ],
    method: [
      'Electronic data collection platforms with real-time monitoring.',
      'GPS-enabled verification and GIS-supported facility mapping.',
      'Trained supervisors, researchers and enumerators across multiple urban locations.',
      'Centralised monitoring and data quality control.',
    ],
    examinedTitle: ['What the study', 'assessed'],
    examined: [
      'Availability of primary healthcare services',
      'Maternal, neonatal, and child health services',
      'Human resources for health',
      'Facility infrastructure and equipment',
      'Essential medicines and diagnostic capacity',
      'Referral systems and service accessibility',
      'Water, sanitation, hygiene, and waste management systems',
      'Digital reporting and health information systems',
    ],
    outputs: [
      'Report on Health Facility Survey in Urban Area, September 2023.',
      'GIS-supported mapping and verification of urban health facilities.',
      'Recommendations on service coverage, infrastructure planning, health system governance and equitable access.',
    ],
    value: [
      'Evidence for urban health planning, institutional strengthening and decision-making under UPHCSDP-II',
      'Support for broader urban health sector reforms in Bangladesh',
    ],
    relatedServices: [S.health, S.survey, S.data],
  },

  'humanitarian-refugee-protection-and-community-resilience-endline-evaluation-at-rohingya-camps': {
    kind: 'Humanitarian',
    shortTitle: 'GBV Protection and Community Resilience End-line Evaluation, Rohingya Camps',
    summary:
      'End-line evaluation of World Vision Bangladesh’s project, supported by World Vision Japan, strengthening protection against gender-based violence (GBV) in the Rohingya camps and host communities of Cox’s Bazar.',
    cover: '/uploads/1778600696935-ec52b96cfb3d1dab591a44b5.jpeg',
    challenge: [
      'Assessing the effectiveness, outcomes and sustainability of GBV prevention and response interventions.',
      'Working in one of the world’s largest refugee settings, shaped by displacement, gender inequality and social vulnerability.',
      'Capturing the views of Forcibly Displaced Myanmar Nationals (FDMNs) and host communities safely.',
    ],
    role: [
      'End-line evaluation design and methodological framework development',
      'Quantitative and qualitative data collection in refugee camps and host communities',
      'GBV-related protection and resilience assessments',
      'Community consultations and stakeholder engagement',
      'Data analysis, interpretation, and reporting',
      'Strategic recommendations for humanitarian programming and sustainability',
    ],
    method: [
      'Quantitative and qualitative data collection in refugee camps and host communities.',
      'Ethical, survivor-sensitive humanitarian research under strict safeguarding, confidentiality and Do No Harm principles.',
      'Gender-responsive, participatory methods with women, adolescent girls, community members, service providers and humanitarian stakeholders.',
    ],
    examinedTitle: ['What the evaluation', 'examined'],
    examined: [
      'Gender-Based Violence (GBV) prevention and response systems',
      'Community awareness and protection mechanisms',
      'Survivor-centered support services and referral pathways',
      'Women and adolescent girls’ safety and participation',
      'Psychosocial support and community resilience',
      'Access to protection and humanitarian services',
      'Capacity strengthening of local protection structures',
    ],
    outputs: [
      'End-line evaluation report, 2023.',
      'Recommendations to improve GBV prevention systems, survivor support, community engagement and resilience-building.',
      'Strategic recommendations for humanitarian programming and sustainability.',
    ],
    value: [
      'Evidence on community-based protection approaches in highly vulnerable humanitarian settings',
      'Strengthened protection-focused programming in refugee and host communities in Bangladesh',
    ],
    relatedServices: [S.evaluation, S.gender, S.me],
  },

  'livelihood-national-evaluation-of-employment-centric-interventions': {
    kind: 'Livelihood',
    shortTitle: 'National Evaluation of Employment-Centric Interventions',
    summary:
      'A nationwide impact evaluation for the Department of Social Services of employment-focused livelihood and social protection interventions implemented before December 2022.',
    cover: '/uploads/1778600074145-94bf5a998cfda0d72787130f.jpeg',
    challenge: [
      'Assessing the effectiveness, sustainability and socio-economic impact of employment-focused interventions.',
      'Understanding how livelihood and employment support contributes to poverty reduction, economic resilience, skills development and social inclusion.',
      'Measuring effects on beneficiary well-being, employment opportunities and household economic conditions.',
    ],
    role: [
      'Nationwide study design and evaluation framework development',
      'Quantitative and qualitative data collection methodologies',
      'Household-level beneficiary assessments',
      'Stakeholder consultations and institutional reviews',
      'Livelihood and employment outcome analysis',
      'Data management, statistical analysis, and reporting',
      'Policy recommendations and strategic dissemination support',
    ],
    method: [
      'A nationwide evaluation framework combining quantitative and qualitative approaches.',
      'Household-level beneficiary assessments.',
      'Stakeholder consultations and institutional reviews.',
      'Technology-enabled data collection with multidisciplinary teams across multiple districts and socio-economic settings.',
    ],
    examinedTitle: ['What the evaluation', 'examined'],
    examined: [
      'Employment generation and income improvement',
      'Skills development and vocational support outcomes',
      'Entrepreneurship and self-employment opportunities',
      'Household economic resilience and financial stability',
      'Social inclusion and support for vulnerable populations',
      'Sustainability and long-term impact of interventions',
      'Institutional effectiveness and service delivery mechanisms',
    ],
    outputs: [
      'Evaluating the Impact of Employment-Centric Interventions by the Department of Social Services (study report).',
      'Recommendations to improve interventions, strengthen beneficiary targeting and enhance service delivery.',
      'Policy recommendations and dissemination support.',
    ],
    value: [
      'Evidence for livelihood and social protection policy and decision-making in Bangladesh',
      'Support for sustainable poverty reduction initiatives under the Department of Social Services',
    ],
    relatedServices: [S.evaluation, S.livelihood, S.me],
  },

  'rmg-sector-child-development-and-stem-opportunities-baseline-study': {
    kind: 'RMG Sector',
    shortTitle: 'OPORAJITA Baseline: Child Development and STEM Opportunities',
    summary:
      'Baseline study for Save the Children’s OPORAJITA project, supported by the H&M Foundation, on children of women garment workers in Bangladesh’s ready-made garment (RMG) sector.',
    cover: '/uploads/1778600289658-a76319c7f12e21672eea4b48.jpeg',
    challenge: [
      'Assessing the conditions, vulnerabilities and support systems affecting children of RMG workers and their families.',
      'Generating evidence on child protection, nutrition, education, life skills and STEM opportunities.',
      'Establishing baseline indicators for programme planning, monitoring and long-term impact assessment.',
    ],
    role: [
      'Baseline study design and methodological framework development',
      'Household and community-level assessments',
      'Child-sensitive quantitative and qualitative research',
      'Stakeholder consultations and institutional mapping',
      'Data management, analysis, and evidence generation',
      'Reporting and strategic recommendations',
    ],
    method: [
      'Household and community-level assessments.',
      'Participatory, child-friendly quantitative and qualitative research.',
      'Engagement with children, caregivers, women garment workers, teachers, local stakeholders and service providers.',
      'Ethical research standards, safeguarding protocols and gender-responsive methods.',
    ],
    examinedTitle: ['What the study', 'explored'],
    examined: [
      'Child protection and safeguarding mechanisms',
      'Access to education and learning opportunities',
      'Nutrition and health-related conditions',
      'Life skills and future readiness of adolescents',
      'STEM exposure and educational opportunities',
      'Parenting support systems for women garment workers',
      'Community awareness and reporting mechanisms on child rights issues',
    ],
    outputs: [
      'Baseline Report: Collective Impact on Future of Work in Bangladesh (OPORAJITA) project, May 2023.',
      'Key baseline indicators for monitoring and impact assessment.',
      'Findings on gaps in child protection awareness, access to services and educational opportunities.',
    ],
    value: [
      'Identified opportunities to strengthen community support systems, parenting practices and child-centred development',
      'Evidence to improve programme strategies on education, child protection, nutrition, adolescent empowerment and future workforce readiness',
    ],
    relatedServices: [S.baseline, S.education, S.gender],
  },
}

/** Report order for previous / next links: the order the live site lists them. */
export const REPORT_ORDER = Object.keys(REPORT_STUDIES)
