/**
 * Questions and answers for the round 3 service pages, keyed by page slug (see ./model.ts).
 *
 * Questions follow what people search for (procurement "firm/company" searches and the "what is" /
 * "difference between" questions Google shows under them). Answers use only facts already on the site:
 * the service data modules in lib/, the case studies and the office facts (Dhaka HQ, Nairobi regional
 * office, founded 2018). Method definitions are general knowledge, not claims about RMCL.
 * Keep answers to 40–90 words so search engines and AI assistants can quote them whole.
 */
export type Faq = { q: string; a: string; link?: { href: string; label: string } }

const OFFICES =
  'RMCL is headquartered in Dhaka, Bangladesh, and has an East Africa regional office in Nairobi, Kenya, so it works on assignments in Bangladesh, Kenya and the wider region.'

/** Homepage: who RMCL is and what it is best known for (public health, consulting, baseline to endline). */
export const HOME_FAQS: Faq[] = [
  {
    q: 'What is RMCL?',
    a: 'Research and Management Consultants Ltd (RMCL) is a research and management consulting firm founded in 2018, headquartered in Dhaka, Bangladesh, with an East Africa regional office in Nairobi, Kenya. It provides research, monitoring and evaluation, public health research, data analytics, policy advisory and technical assistance to governments, development partners, UN agencies, NGOs, academia and the private sector.',
  },
  {
    q: 'What public health research does RMCL do?',
    a: 'RMCL designs and runs public health studies on HIV and key populations, drug use, sexual and reproductive health and rights, prison health, immunization and health service delivery, from protocol and ethics through fieldwork, epidemiological analysis and policy recommendations.',
    link: { href: '/services/public-health', label: 'Public health research' },
  },
  {
    q: 'Does RMCL conduct baseline, midline and endline assessments?',
    a: 'Yes. Baseline, midline and endline assessments are one of RMCL’s core services: comparable survey design across rounds, enumerator training and supervision, digital data collection with quality checks, weighting and analysis, and reporting for donors and programme teams in agriculture, health, child protection, social protection and governance.',
    link: { href: '/service-lines/baseline-assessments', label: 'Baseline to endline assessments' },
  },
  {
    q: 'Is RMCL a monitoring and evaluation firm?',
    a: 'Yes. RMCL is a monitoring and evaluation consulting firm providing MEAL frameworks, third-party monitoring, and process, outcome and impact evaluations using the OECD-DAC criteria. Its evaluations include gender-based violence prevention work in the Rohingya refugee response and a nationwide evaluation of employment-focused interventions for the Department of Social Services.',
    link: { href: '/services/monitoring-evaluation', label: 'Monitoring and evaluation' },
  },
  {
    q: 'Where does RMCL work?',
    a: 'RMCL works across Bangladesh, in Kenya and East Africa from its Nairobi office, and internationally, including remote data analysis and reporting for organisations outside the region.',
  },
  {
    q: 'How do I commission RMCL for an assignment?',
    a: 'Send your terms of reference or a short description of the study to info@rm-consultants.asia, call +880 1842 991971, or use the contact form. RMCL can respond to requests for proposals and expressions of interest from donors, UN agencies, NGOs and government programmes.',
    link: { href: '/contact', label: 'Contact RMCL' },
  },
]

export const SERVICE_FAQS: Record<string, Faq[]> = {
  'monitoring-evaluation': [
    {
      q: 'What does a monitoring and evaluation firm do?',
      a: 'A monitoring and evaluation (M&E) firm measures whether a programme is being delivered as planned and whether it achieves its intended results. Typical work includes designing M&E frameworks and indicators, running baseline, midline and endline studies, third-party monitoring, and process, outcome and impact evaluations, then turning the findings into reports and recommendations for donors and managers.',
    },
    {
      q: 'What M&E services does RMCL provide in Bangladesh?',
      a: 'RMCL provides MEAL (monitoring, evaluation, accountability and learning) framework and indicator development, third-party monitoring and verification, process and performance evaluations, baseline, midline and endline evaluations, real-time monitoring systems, outcome and impact assessments, and learning and adaptive management support for governments, development partners, NGOs and donor-funded programmes.',
    },
    {
      q: 'Which evaluation frameworks does RMCL use?',
      a: 'RMCL structures evaluations around the OECD-DAC criteria (relevance, coherence, effectiveness, efficiency, impact and sustainability) and uses Theory of Change analysis, quantitative and qualitative methods, participatory techniques, cost-effectiveness assessment and rapid field verification. Designs are tailored to each programme’s objectives, donor requirements and operating context.',
      link: { href: '/services/evaluation', label: 'Independent programme evaluation' },
    },
    {
      q: 'Does RMCL work outside Bangladesh?',
      a: OFFICES,
    },
  ],

  evaluation: [
    {
      q: 'What is an independent programme evaluation?',
      a: 'An independent evaluation is carried out by a team that is not involved in running the programme, so its findings on relevance, effectiveness, efficiency, impact and sustainability can be trusted by donors and stakeholders. It usually combines household surveys, key informant interviews, focus group discussions and document review.',
    },
    {
      q: 'What is the difference between a process, outcome and impact evaluation?',
      a: 'A process evaluation examines how a programme is being implemented and whether delivery follows the plan. An outcome evaluation measures the changes the programme set out to achieve among its participants. An impact evaluation estimates how much of that change can be attributed to the programme, usually by comparing against a baseline or a comparison group.',
    },
    {
      q: 'What evaluations has RMCL conducted?',
      a: 'RMCL has evaluated gender-based violence prevention and protection work in the Rohingya refugee response in Cox’s Bazar, conducted a nationwide evaluation of employment-focused interventions for the Department of Social Services, and run baseline studies for child protection and agriculture programmes in Bangladesh.',
      link: { href: '/case-studies/csec-baseline-study-bangladesh', label: 'CSEC baseline study' },
    },
    {
      q: 'Can RMCL respond to an evaluation terms of reference?',
      a: 'Yes. RMCL supports the full evaluation cycle from a terms of reference: evaluation design and inception, fieldwork with its own survey, interview and focus group teams, analysis, and reporting suited to donor requirements, programme adaptation and policy decisions.',
      link: { href: '/contact', label: 'Send your terms of reference' },
    },
  ],

  research: [
    {
      q: 'What types of research does RMCL conduct?',
      a: 'RMCL conducts quantitative, qualitative and mixed-methods research, including national and sub-national household surveys, KAP studies, needs assessments, baseline, midline and endline studies, operational and implementation research, social and behavioural studies, public health research, and market and feasibility studies.',
    },
    {
      q: 'What is a KAP study?',
      a: 'A KAP study measures the knowledge, attitudes and practices of a population on a specific topic, such as a health behaviour or an agricultural technique. It is usually a structured survey, sometimes paired with focus groups, and is used to design programmes, target messages and track change over time.',
    },
    {
      q: 'What is the difference between quantitative, qualitative and mixed-methods research?',
      a: 'Quantitative research measures how much or how many using structured surveys and statistics. Qualitative research explains why and how, through interviews, focus groups and observation. Mixed-methods research combines the two so the numbers and the explanations support each other, which is common in development and public health studies.',
    },
    {
      q: 'Which sectors does RMCL research cover?',
      a: 'RMCL’s research covers public health, governance, agriculture, climate, education, livelihoods, social protection and market systems, for governments, development partners, NGOs, academic institutions and private-sector organisations in Bangladesh and regional contexts.',
    },
  ],

  'public-health': [
    {
      q: 'What public health research does RMCL do in Bangladesh?',
      a: 'RMCL designs and implements studies on HIV, sexual and reproductive health and rights, drug use, prison health, immunization, community health, key populations and health service delivery, including epidemiological research, population-based surveys, health systems assessments, programme evaluation and implementation research.',
    },
    {
      q: 'What is key population mapping and size estimation?',
      a: 'Key population mapping and size estimation locates the places where groups at higher risk of HIV, such as people who inject drugs, sex workers and men who have sex with men, can be reached, and estimates how many people are in each group. HIV programmes use the results to plan prevention, testing and treatment services.',
      link: { href: '/case-studies/hiv-key-population-research-bangladesh', label: 'HIV and key population research' },
    },
    {
      q: 'Who commissions RMCL’s public health research?',
      a: 'RMCL works with government agencies, universities, UN agencies, international NGOs and development partners, supporting the full research cycle from protocol development and ethics through field implementation, analysis, reporting and dissemination.',
    },
    {
      q: 'Does RMCL work on immunization and health data systems?',
      a: 'Yes. RMCL has worked on immunization data systems in Bangladesh, along with health data analysis, reporting and visualization, and data quality assurance for health programmes.',
      link: { href: '/case-studies/immunization-data-systems-bangladesh', label: 'Immunization data systems case study' },
    },
  ],

  'data-analytics-reporting': [
    {
      q: 'Which data analysis tools does RMCL use?',
      a: 'RMCL works in SPSS, Stata, R, Python and Power BI for analysis and dashboards, GIS and mapping platforms for spatial analysis, SurveyCTO, KoboToolbox and ODK for digital data collection, and SQL database systems for data management.',
    },
    {
      q: 'Can RMCL analyse data for organisations outside Bangladesh?',
      a: 'Yes. RMCL provides data analytics and reporting to organisations in Bangladesh and internationally, including remote analytical support for governments, development partners, NGOs, health systems, research institutions and private-sector clients.',
    },
    {
      q: 'What does RMCL deliver from a data analysis assignment?',
      a: 'Typical outputs are analytical reports and policy briefs, executive dashboards and visualizations, infographics and presentations, and automated or real-time reporting systems, built on cleaned and documented data.',
    },
  ],

  'baseline-assessments': [
    {
      q: 'What is the difference between a baseline, midline and endline survey?',
      a: 'A baseline survey is carried out before a programme starts and records the starting values of its indicators. A midline survey, part-way through, checks progress and informs course corrections. An endline survey, at the end, measures the same indicators again so the change can be compared with the baseline, ideally against a comparison group.',
    },
    {
      q: 'Why do baseline and endline surveys need to be comparable?',
      a: 'If the questions, sample, field protocols or indicator definitions change between rounds, a difference in results may reflect the measurement change rather than real change. RMCL harmonises instruments across rounds, documents sampling and weighting decisions, and keeps pre-analysis plans so trend claims hold up in evaluations and audits.',
    },
    {
      q: 'What does RMCL deliver in a baseline study?',
      a: 'RMCL covers assessment design and pre-analysis documentation, instrument development, enumerator training and supervision with back-checking, field data collection with validation, weighting and comparability analysis, and reporting with learning workshops for partners.',
      link: { href: '/case-studies/agriculture-baseline-survey-bangladesh', label: 'Agriculture baseline survey' },
    },
    {
      q: 'Which baseline studies has RMCL conducted in Bangladesh?',
      a: 'RMCL has conducted an agriculture baseline survey and a mixed-method baseline of the criminal justice system response to the commercial sexual exploitation of children across four divisions, as well as assessment cycles in health, social protection and governance-linked programmes.',
      link: { href: '/case-studies/csec-baseline-study-bangladesh', label: 'CSEC baseline study' },
    },
  ],

  'survey-data-collection': [
    {
      q: 'What does a data collection firm do?',
      a: 'A data collection firm runs the fieldwork for a survey or study: it adapts the questionnaire, recruits and trains enumerators, collects data in the field (usually on tablets or phones), supervises and back-checks interviews, and delivers a cleaned dataset with documentation.',
    },
    {
      q: 'Does RMCL use digital data collection?',
      a: 'Yes. RMCL runs digital data collection on platforms such as SurveyCTO, KoboToolbox and ODK, with real-time validation and quality monitoring, so problems are caught while teams are still in the field.',
    },
    {
      q: 'How does RMCL ensure survey data quality?',
      a: 'Through structured enumerator training, field supervision, back-checking of interviews, real-time quality monitoring, data validation and consistency checks, and secure data handling, all documented so the client can see how the data was produced.',
      link: { href: '/insights/data-quality-challenges-in-national-surveys', label: 'Data quality in national surveys' },
    },
    {
      q: 'Can RMCL do the fieldwork only, with our team doing the analysis?',
      a: 'Yes. RMCL can deliver field implementation and cleaned, analysis-ready datasets for your own team, or support the full cycle from questionnaire design and sampling through analysis and reporting.',
    },
  ],

  'third-party-monitoring': [
    {
      q: 'What is third-party monitoring?',
      a: 'Third-party monitoring (TPM) is independent verification of a programme by an organisation that is neither the funder nor the implementer. The monitor checks whether activities, outputs, services and infrastructure were delivered as reported, and gathers beneficiary feedback, so donors and governments have evidence they did not produce themselves.',
    },
    {
      q: 'How is third-party monitoring different from an evaluation?',
      a: 'Third-party monitoring runs during implementation and verifies delivery: what was done, where, for whom and to what standard. An evaluation usually takes place at set points, such as mid-term or end of programme, and judges whether the programme achieved its outcomes and why.',
      link: { href: '/services/evaluation', label: 'Programme evaluation' },
    },
    {
      q: 'What evidence does RMCL collect in third-party monitoring?',
      a: 'RMCL combines document review, site visits, physical and activity verification, beneficiary interviews and perception surveys, observation, photographic or geospatial evidence where appropriate, and data validation, reported against the programme’s indicators, contractual commitments and safeguards.',
    },
    {
      q: 'Which programmes does RMCL monitor?',
      a: 'Donor-funded programmes, social protection and community programmes, infrastructure and service delivery, and public health, agriculture, livelihood and education programmes, including rapid verification and exception-monitoring assignments.',
    },
  ],

  'feasibility-market-assessments': [
    {
      q: 'What is a feasibility study?',
      a: 'A feasibility study tests whether a proposed programme, service, investment or business can work before significant money is committed. It examines demand, institutional and operational capacity, costs, risks and implementation options, and ends with a recommendation to proceed, modify, phase or stop.',
    },
    {
      q: 'What does RMCL’s market assessment cover?',
      a: 'Market size, demand and opportunity; stakeholder, customer and beneficiary consultation; primary data collection; institutional capacity and readiness; operational feasibility; risk, constraint and sustainability analysis; and business cases with implementation roadmaps.',
    },
    {
      q: 'Which sectors does RMCL assess?',
      a: 'Development interventions and service delivery models, agricultural and livelihood value chains, health and social services, digital systems, social enterprises and business opportunities, for development partners, government agencies, NGOs, businesses and investors.',
    },
  ],

  'agriculture-rural-transformation': [
    {
      q: 'What agriculture research and advisory work does RMCL do?',
      a: 'RMCL supports agriculture and rural development programmes with baseline surveys, field research, and policy and technical assistance. RMCL designed the policy, regulatory and operational framework for Bangladesh’s Krishok Smart Card (Krishak Card) for farmers.',
      link: { href: '/case-studies/krishak-smart-card-policy-technical-assistance', label: 'Krishok Smart Card case study' },
    },
    {
      q: 'What is the Krishok Smart Card?',
      a: 'The Krishok Smart Card (also spelled Krishak) is Bangladesh’s national smart-card initiative for farmers, designed to strengthen digital agriculture and farmer-focused service delivery. RMCL developed its policy and regulatory framework, operational and implementation guidance, data governance, privacy and cybersecurity considerations, and digital financing inputs.',
      link: { href: '/case-studies/krishak-smart-card-policy-technical-assistance', label: 'How RMCL supported it' },
    },
  ],
}
