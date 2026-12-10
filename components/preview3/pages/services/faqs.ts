/**
 * Questions and answers for the round 3 site: the homepage, every service, sector and service-line page
 * (keyed by slug, see ./model.ts), and the contact, team and case-study pages.
 *
 * Questions follow how people search in this niche: procurement wording ("firm/company/consultancy in
 * Bangladesh"), acronyms and full terms (M&E/MEAL, TPM, KAP, TVET, GBV), and the "what is", "difference
 * between" and "how to choose" questions Google shows under them. Answers use only facts already on the
 * site (lib/ data modules, case studies, team and office facts) plus general method definitions; the
 * owner confirmed RMCL designed the Krishok Smart Card work and works internationally.
 * Keep answers to 40–90 words so search engines and AI assistants can quote them whole.
 */
export type Faq = { q: string; a: string; link?: { href: string; label: string } }

const OFFICES =
  'RMCL is headquartered in Dhaka, Bangladesh, and has an East Africa regional office in Nairobi, Kenya. It works across Bangladesh, in Kenya and the wider region, and internationally, including remote analysis and reporting for organisations elsewhere.'

const KRISHOK =
  'RMCL provided technical assistance for the Krishok Smart Card (KSC) initiative of Bangladesh’s Ministry of Agriculture under the PARTNER Programme, including development of the National Krishok Smart Card Policy, strategic and operational frameworks, stakeholder engagement, data governance, privacy and cybersecurity considerations, and digital financing inputs.'

/** Homepage: who RMCL is and what it is best known for. */
export const HOME_FAQS: Faq[] = [
  {
    q: 'What is RMCL?',
    a: 'Research and Management Consultants Ltd (RMCL) is a leading research, evaluation and consulting firm in Bangladesh for government and international development work. Founded in 2018 and headquartered in Dhaka, with an East Africa regional office in Nairobi, RMCL provides research, monitoring and evaluation, public health research, baseline to endline assessments, data analytics, policy advisory and technical assistance.',
  },
  {
    q: 'Is RMCL a research and evaluation firm?',
    a: 'Yes. Research and evaluation are at the core of RMCL’s work: household surveys, KAP studies, needs assessments and operational research, and independent process, outcome and impact evaluations using the OECD-DAC criteria, for governments, UN agencies, development partners and NGOs.',
    link: { href: '/services/evaluation', label: 'Independent programme evaluation' },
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
    a: 'Yes. RMCL is a monitoring and evaluation consulting firm providing MEAL frameworks, third-party monitoring, and process, outcome and impact evaluations. Its evaluations include gender-based violence prevention work in the Rohingya refugee response and a nationwide evaluation of employment-focused interventions for the Department of Social Services.',
    link: { href: '/services/monitoring-evaluation', label: 'Monitoring and evaluation' },
  },
  {
    q: 'Does RMCL work with the government and international organisations?',
    a: 'Yes. RMCL works for government ministries and departments, UN agencies, international development partners, international NGOs and national NGOs. Its government work includes the National Krishok Smart Card Policy for the Ministry of Agriculture and a nationwide evaluation for the Department of Social Services.',
    link: { href: '/case-studies', label: 'Case studies' },
  },
  {
    q: 'How do I choose a research and evaluation firm in Bangladesh?',
    a: 'Look for comparable assignments in your sector, a team with research, evaluation and field management experience, in-house enumerator and supervision capacity, clear data quality and ethics procedures, experience with your donor’s reporting requirements (for example OECD-DAC criteria), and case studies or reports you can check. Ask how the firm keeps baseline and endline data comparable.',
  },
  {
    q: 'Where does RMCL work?',
    a: OFFICES,
  },
  {
    q: 'How do I commission RMCL for an assignment?',
    a: 'Send your terms of reference or a short description of the study to info@rm-consultants.asia, call +880 1842 991971, or use the contact form. RMCL responds to requests for proposals and expressions of interest from donors, UN agencies, NGOs and government programmes.',
    link: { href: '/contact', label: 'Contact RMCL' },
  },
]

export const CONTACT_FAQS: Faq[] = [
  {
    q: 'How do I send a terms of reference or RFP to RMCL?',
    a: 'Email the terms of reference, request for proposals or expression of interest to info@rm-consultants.asia, or use the form on this page with the study objectives, geography, timeline and budget range. You can also call +880 1842 991971.',
  },
  {
    q: 'Where are RMCL’s offices?',
    a: 'RMCL’s headquarters is at 1286/3 Begum Rokeya Sarani, Level A-05, Kazipara, Dhaka 1216, Bangladesh. Its East Africa regional office is at P.O. Box 201-00200, Nbaruk Road, Golf Course, Nairobi, Kenya.',
  },
  {
    q: 'Which organisations can commission RMCL?',
    a: 'Government ministries and agencies, UN agencies, international development partners, international and national NGOs, universities and research institutions, and private-sector organisations, for assignments in Bangladesh, Kenya and internationally.',
  },
]

export const TEAM_FAQS: Faq[] = [
  {
    q: 'Who leads RMCL?',
    a: 'RMCL is led by Furkan Hossain, Chairman and CEO, and Md. Fakhrul Hasan, Managing Director. Dr. May H. Maloba is Country Director of RMCL Kenya. Senior advisors include Prof. Dr. Mohammad Tajul Islam (research) and Prof. Dr. Md. Kapil Ahmed (evaluations).',
  },
  {
    q: 'What expertise does RMCL’s team have?',
    a: 'RMCL’s team includes public health researchers, monitoring and evaluation specialists, statisticians, qualitative experts, field operations managers, ICT experts and policy consultants, working across Bangladesh and internationally.',
  },
]

export const CASE_STUDY_FAQS: Faq[] = [
  {
    q: 'What projects has RMCL delivered?',
    a: 'RMCL’s work includes the National Krishok Smart Card Policy and a nationwide farmers’ needs assessment for the Ministry of Agriculture, a nationwide drug use prevalence study for the Department of Narcotics Control with Bangladesh Medical University, an urban health facility survey under UPHCSDP-II, the national Guideline for Prison Health Interventions, a 14-district assessment among people who inject drugs and female sex workers for Save the Children, a GBV end-line evaluation in the Rohingya camps for World Vision, and a national evaluation for the Department of Social Services.',
  },
  {
    q: 'Does RMCL work on government projects?',
    a: KRISHOK,
    link: { href: '/case-studies/krishak-smart-card-policy-technical-assistance', label: 'Krishok Smart Card case study' },
  },
]

export const SERVICE_FAQS: Record<string, Faq[]> = {
  'monitoring-evaluation': [
    {
      q: 'What does a monitoring and evaluation firm do?',
      a: 'A monitoring and evaluation (M&E) firm measures whether a programme is being delivered as planned and whether it achieves its intended results. Typical work includes designing M&E frameworks and indicators, running baseline, midline and endline studies, third-party monitoring, and process, outcome and impact evaluations, then turning the findings into reports and recommendations for donors and managers.',
    },
    {
      q: 'What is MEAL?',
      a: 'MEAL stands for monitoring, evaluation, accountability and learning. It extends M&E with accountability to the people a programme serves (feedback and complaints mechanisms) and with learning, so findings feed back into programme decisions. RMCL designs MEAL frameworks, indicators and real-time monitoring systems.',
    },
    {
      q: 'What M&E services does RMCL provide in Bangladesh?',
      a: 'RMCL provides MEAL framework and indicator development, third-party monitoring and verification, process and performance evaluations, baseline, midline and endline evaluations, real-time monitoring systems, outcome and impact assessments, and learning and adaptive management support for governments, development partners, NGOs and donor-funded programmes.',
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
      q: 'What are the OECD-DAC evaluation criteria?',
      a: 'The OECD-DAC criteria are the six standard questions most donors ask of a programme: relevance (is it doing the right things), coherence (does it fit with other interventions), effectiveness (is it achieving its objectives), efficiency (how well are resources used), impact (what difference does it make) and sustainability (will the benefits last).',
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
      q: 'What is a needs assessment?',
      a: 'A needs assessment identifies the gap between a population’s current situation and what it needs, so a programme can be designed or targeted around real priorities. It typically combines secondary data review, household or facility surveys, key informant interviews and community consultation.',
    },
    {
      q: 'What is the difference between quantitative, qualitative and mixed-methods research?',
      a: 'Quantitative research measures how much or how many using structured surveys and statistics. Qualitative research explains why and how, through interviews, focus groups and observation. Mixed-methods research combines the two so the numbers and the explanations support each other, which is common in development and public health studies.',
    },
    {
      q: 'Which sectors does RMCL research cover?',
      a: 'RMCL’s research covers public health, governance, agriculture, climate, education, livelihoods, social protection and market systems, for governments, development partners, NGOs, academic institutions and private-sector organisations in Bangladesh and internationally.',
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
      q: 'How does RMCL handle research ethics in health studies?',
      a: 'Research ethics, safeguarding and quality assurance are built into RMCL’s public health studies, from protocol development and ethical review through informed consent, confidential data handling and field supervision, which matters most when working with hidden, stigmatised and high-risk populations.',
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
    {
      q: 'Can RMCL build a programme dashboard?',
      a: 'Yes. RMCL builds dashboard and visualization systems, GIS maps and automated reporting tools that bring programme, survey and monitoring data together so managers and donors can track performance without waiting for reports.',
    },
  ],

  'policy-development-strategic-advisory': [
    {
      q: 'What policy and strategic advisory services does RMCL provide?',
      a: 'RMCL provides policy reviews and situational analysis, strategic planning and roadmap development, regulatory framework development, stakeholder consultations and workshops, governance and institutional analysis, and evidence synthesis and benchmarking for governments, development partners, NGOs and institutions.',
    },
    {
      q: 'Which policy areas does RMCL work on?',
      a: 'Health and public health policy, agricultural and rural development policy, social protection and inclusion, digital governance and smart systems, climate and environmental policy, and youth and employment strategies.',
    },
    {
      q: 'Has RMCL developed a national policy?',
      a: 'Yes. ' + KRISHOK,
      link: { href: '/case-studies/krishak-smart-card-policy-technical-assistance', label: 'Krishok Smart Card case study' },
    },
  ],

  'technical-assistance-project-management': [
    {
      q: 'What is technical assistance in development projects?',
      a: 'Technical assistance (TA) is expert support that helps a government agency or programme design, set up and run its work: policy and operational frameworks, standard operating procedures, implementation planning, coordination, quality assurance and reporting, often with the aim of leaving stronger institutional capacity behind.',
    },
    {
      q: 'What technical assistance and project management does RMCL provide?',
      a: 'Project planning and implementation support, technical advisory and operational guidance, SOP and framework development, stakeholder coordination and facilitation, project monitoring and quality assurance, procurement and donor compliance support, and strategic implementation roadmaps.',
    },
    {
      q: 'What technical assistance has RMCL delivered for government?',
      a: KRISHOK,
      link: { href: '/case-studies/krishak-smart-card-policy-technical-assistance', label: 'Krishok Smart Card case study' },
    },
  ],

  'training-capacity-development': [
    {
      q: 'What training and capacity development does RMCL offer?',
      a: 'Training needs assessments, curriculum and module development, Training of Trainers (ToT), leadership and management development, digital and blended learning, institutional strengthening, and mentorship and coaching, for government institutions, NGOs, INGOs, health systems, academic institutions and community organisations.',
    },
    {
      q: 'What is a Training of Trainers (ToT)?',
      a: 'A Training of Trainers prepares a group of staff to deliver a training programme themselves, covering both the technical content and how to teach it to adults. It lets an organisation scale training across districts or partners without relying on outside trainers for every session.',
    },
    {
      q: 'Which subjects does RMCL train in?',
      a: 'Public health and HIV/AIDS, research methodology and ethics, monitoring and evaluation, gender and safeguarding, climate resilience and disaster risk reduction, project management and donor compliance, and ICT and digital systems.',
    },
  ],

  'digital-transformation-ict-solutions': [
    {
      q: 'What digital transformation and ICT services does RMCL provide?',
      a: 'MIS and database development, mobile and web applications, digital dashboards and reporting tools, AI-assisted analytics, telemedicine and digital health platforms, GIS and mapping systems, and digital transformation strategies for governments, development partners and NGOs.',
    },
    {
      q: 'What is an MIS for a development programme?',
      a: 'A management information system (MIS) is the database and software a programme uses to record its activities, beneficiaries and results in one place, so staff can report, monitor performance and make decisions from up-to-date data instead of scattered spreadsheets.',
    },
    {
      q: 'Has RMCL worked on smart card and e-governance systems?',
      a: 'Yes. RMCL’s digital work covers smart card systems, health information systems, agricultural digitalisation, e-governance, digital learning and community reporting platforms, including the Krishok Smart Card for farmers in Bangladesh.',
      link: { href: '/case-studies/krishak-smart-card-policy-technical-assistance', label: 'Krishok Smart Card case study' },
    },
  ],

  'agriculture-rural-transformation': [
    {
      q: 'What agriculture research and advisory work does RMCL do?',
      a: 'RMCL supports agriculture and rural development programmes with baseline surveys, field research, and policy and technical assistance, including the National Krishok Smart Card Policy for farmers, developed for the Ministry of Agriculture under the PARTNER Programme.',
      link: { href: '/case-studies/agriculture-baseline-survey-bangladesh', label: 'Agriculture baseline survey' },
    },
    {
      q: 'What is the Krishok Smart Card?',
      a: 'The Krishok Smart Card (also spelled Krishak) is Bangladesh’s national smart-card initiative for farmers, led by the Ministry of Agriculture, to deliver farmer services digitally. ' + KRISHOK,
      link: { href: '/case-studies/krishak-smart-card-policy-technical-assistance', label: 'How RMCL supported it' },
    },
  ],

  livelihood: [
    {
      q: 'What livelihood research does RMCL do?',
      a: 'Livelihood and resilience assessments, socio-economic and household studies, enterprise and value chain analysis, livelihood programme evaluation, geographic and community livelihood mapping, and participatory planning and baselines for governments, NGOs and development partners.',
    },
    {
      q: 'What is a graduation programme evaluation?',
      a: 'Graduation programmes help extremely poor households move into sustainable livelihoods through a sequence of support such as consumption assistance, assets, training and savings. An evaluation measures whether households have graduated and stay out of extreme poverty. RMCL evaluates economic inclusion and graduation programmes.',
    },
    {
      q: 'Has RMCL evaluated livelihood and social protection programmes?',
      a: 'Yes. RMCL conducted a nationwide evaluation of employment-focused livelihood and social protection interventions for the Department of Social Services, along with livelihood and resilience baseline and endline studies and social protection and safety net reviews.',
    },
  ],

  'gender-equity': [
    {
      q: 'What gender and social inclusion research does RMCL do?',
      a: 'Gender analysis, GBV assessments, social inclusion research, protection programme evaluation, equity-focused monitoring and community consultation across health, education, livelihoods and humanitarian settings.',
    },
    {
      q: 'Has RMCL evaluated GBV programmes?',
      a: 'Yes. RMCL conducted an endline evaluation of a gender-based violence prevention and protection project in the Rohingya refugee camps in Cox’s Bazar, assessing its effectiveness, outcomes and sustainability.',
      link: { href: '/services/evaluation', label: 'Programme evaluation' },
    },
    {
      q: 'How does RMCL research sensitive topics safely?',
      a: 'Safeguarding and ethical research practice are built into all of RMCL’s field operations, using mixed-methods and participatory approaches that centre community voices and protect respondents when working with vulnerable and hard-to-reach populations.',
    },
  ],

  'environment-climate': [
    {
      q: 'What climate and environmental research does RMCL do in Bangladesh?',
      a: 'Climate vulnerability assessment, environmental baseline studies, climate adaptation planning and research, climate resilience measurement, disaster risk and vulnerability analysis, and environmental health assessment for governments, development partners, NGOs and institutions.',
    },
    {
      q: 'What is a climate vulnerability assessment?',
      a: 'A climate vulnerability assessment identifies which communities, livelihoods and assets are most exposed and sensitive to climate hazards such as floods, cyclones and salinity, and how well they can adapt, so adaptation programmes and investments can be targeted where they are needed most.',
    },
    {
      q: 'Does RMCL conduct environmental and social baseline surveys?',
      a: 'Yes. RMCL conducts environmental and social baseline surveys for development projects, climate adaptation programme baselines and evaluations, and livelihood resilience studies in climate-vulnerable areas.',
      link: { href: '/service-lines/baseline-assessments', label: 'Baseline to endline assessments' },
    },
  ],

  technology: [
    {
      q: 'What technology advisory does RMCL provide?',
      a: 'Digital and ICT strategy advisory, data platform and architecture design, cloud and application roadmaps, security and resilience reviews, systems integration planning and technology programme monitoring for public sector, NGO and development clients.',
    },
    {
      q: 'Can RMCL help us choose and procure software?',
      a: 'Yes. RMCL supports software selection and requirements documentation, technology feasibility studies and ICT procurement, with clear documentation for procurement, implementation and governance, and a balanced view of usability, security, sustainability and cost.',
    },
  ],

  'education-tvet-skills': [
    {
      q: 'What education and TVET research does RMCL do?',
      a: 'Education system and policy assessment, labour market assessment, skills gap and demand analysis, TVET and training needs assessment, workforce readiness and employability research, and education and skills programme evaluation in Bangladesh.',
    },
    {
      q: 'What is TVET?',
      a: 'TVET stands for technical and vocational education and training: education and training that prepares people for specific trades and occupations. TVET research looks at whether training matches what employers need and whether graduates find work.',
    },
    {
      q: 'What is a labour market assessment?',
      a: 'A labour market assessment analyses the demand for and supply of skills in an area or sector, using employer surveys, labour force data and interviews, so training and employment programmes prepare people for jobs that actually exist.',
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
      q: 'How large should a baseline survey sample be?',
      a: 'It depends on the indicators, how much change the programme expects to detect, the confidence level and power required, the design effect of cluster sampling, and whether results are needed for subgroups such as districts or women and men. The sample is calculated for the endline comparison, not just the baseline.',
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
      q: 'What is back-checking in a survey?',
      a: 'Back-checking means a supervisor re-interviews a random share of respondents with a few key questions and compares the answers with the original interview. It detects fabricated or careless interviews early and is a standard quality control in household surveys.',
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
      q: 'When do donors use third-party monitoring?',
      a: 'Donors and governments use third-party monitoring when they need independent evidence of delivery: for large or geographically spread programmes, results-based payments, compliance and safeguards checks, or places their own staff cannot easily reach.',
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
}
