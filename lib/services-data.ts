/**
 * Central RMCL service practice-area content (mirrors each `app/services/<slug>/page.tsx` file).
 * Icon strings are Lucide React component names for mapping in UI.
 */

import type { Service } from '@/types'

export const services = {
  'public-health': {
    title: 'Public Health Research and Systems Strengthening',
    description:
      'RMCL delivers rigorous epidemiological research, surveillance systems, and programme evaluations to support evidence-based public health decision-making.',
    overview:
      'RMCL provides end-to-end public health consulting services including epidemiological studies, health systems assessments, surveillance system design, and programme evaluation. We work with governments, UN agencies, and development partners to generate actionable evidence and strengthen national health systems — producing findings that are methodologically rigorous, operationally relevant, and suitable for donor reporting, policy advocacy, and programme adaptation.',
    coreServices: [
      { icon: 'Microscope', label: 'Epidemiological Studies' },
      { icon: 'Database', label: 'Surveillance System Design' },
      { icon: 'ClipboardList', label: 'Monitoring, Evaluation & Learning' },
      { icon: 'HeartPulse', label: 'Health Systems Strengthening' },
      { icon: 'FileSearch', label: 'Operational Research' },
      { icon: 'ShieldCheck', label: 'Data Quality Assurance' },
    ],
    projectTypes: [
      'National HIV and key population size estimation studies',
      'Drug use surveillance and behavioural research',
      'Immunization programme evaluations (EPI)',
      'Non-communicable disease (NCD) burden assessments',
      'Health facility readiness and quality-of-care surveys',
      'Digital health and DHIS2 data system strengthening',
    ],
    valueProps: [
      'Methodologies aligned with WHO, STROBE, and UNODC standards',
      'Capacity for large-scale multi-site field research operations',
      'Established relationships with government health ministries and UN agencies',
      'Data-driven policy briefs and technical reports for donor reporting',
    ],
    metadata: {
      title: 'Public Health Research & Systems Strengthening',
      description:
        'RMCL delivers epidemiological research, surveillance systems, and programme evaluations for governments, UN agencies, and development partners.',
    },
    sidebar: {
      ctaTitle: 'Discuss your public health project',
      ctaIntro:
        'Whether you need a study design, evaluation framework, or field research management — our public health team is ready to engage.',
      relatedInsight: {
        href: '/insights/optimizing-immunization-data-systems',
        title: 'Optimizing Immunization Data Systems (EPI)',
        description: 'Case snapshot on EPI data quality and reporting improvements.',
      },
      aboutNote:
        'RMCL has been operating in public health research since 2018, with field experience across Bangladesh and East Africa.',
    },
    ctaStrip: {
      heading: 'Ready to commission public health research?',
      body: "RMCL's public health team works from study inception through to final reporting — including ethics, field management, analysis, and dissemination.",
    },
    imagePath: null,
  },

  livelihood: {
    title: 'Livelihood Research and Economic Resilience Advisory',
    description:
      'RMCL supports livelihoods and inclusive growth through socio-economic assessments, resilience analysis, value chain research, and programme evidence for communities and institutions.',
    overview:
      'RMCL works with governments, NGOs, and development partners to generate evidence on livelihoods, economic resilience, social protection, and inclusive enterprise. Our services span baseline and impact studies, participatory assessments, market and value chain analysis, and monitoring of livelihoods programming — producing findings suited to programme adaptation, donor reporting, and national planning.',
    coreServices: [
      { icon: 'Sprout', label: 'Livelihood & Resilience Assessment' },
      { icon: 'Users', label: 'Socio-Economic & Household Studies' },
      { icon: 'Briefcase', label: 'Enterprise & Value Chain Analysis' },
      { icon: 'LineChart', label: 'Livelihood Programme Evaluation' },
      { icon: 'Map', label: 'Geographic & Community Livelihood Mapping' },
      { icon: 'ClipboardList', label: 'Participatory Planning & Baselines' },
    ],
    projectTypes: [
      'Livelihood and resilience baseline and endline studies',
      'Economic inclusion and graduation programme evaluations',
      'Agricultural and non-farm enterprise assessments',
      'Social protection and safety net reviews',
      'Community-driven development and participatory research',
    ],
    valueProps: [
      'Field-rooted livelihoods research with strong social and economic analysis',
      'Mixed-methods designs that combine quantitative data with community insight',
      'Practical recommendations for programme and partner decision-making',
      'Alignment with donor and national frameworks for inclusive growth',
    ],
    metadata: {
      title: 'Livelihood Research & Economic Resilience Advisory',
      description:
        'Livelihood and resilience assessments, socio-economic household studies, value chain analysis and livelihood programme evaluation in Bangladesh.',
    },
    sidebar: {
      ctaTitle: 'Discuss your livelihood or resilience assignment',
      ctaIntro:
        'Our livelihoods team is available for study design, field assessments, and evaluation of inclusive economic programming.',
      relatedInsight: {
        href: '/insights/agriculture-baseline-study-lessons-learned',
        title: 'Agriculture Baseline Study: Lessons Learned',
        description: 'Case snapshot on baseline survey design and field operations.',
      },
      aboutNote:
        'RMCL combines economic and social research experience across Bangladesh and East Africa for livelihoods and development clients.',
    },
    ctaStrip: {
      heading: 'Ready to commission a livelihood or resilience study?',
      body: 'Get in touch with our team to discuss how RMCL can support your research or advisory needs.',
    },
    imagePath: null,
  },

  'gender-equity': {
    title: 'Gender, Equity and Social Inclusion Research',
    description:
      'Gender-responsive research, GBV assessments and social inclusion studies that support equitable programme design and policy action.',
    overview:
      'RMCL supports governments, NGOs, and development partners in understanding gender, equity, protection, and inclusion challenges across health, education, livelihoods, and humanitarian settings. Our work generates evidence to improve access, accountability, and outcomes for vulnerable and marginalised communities — including women, girls, persons with disabilities, and conflict-affected populations.',
    coreServices: [
      { icon: 'Scale', label: 'Gender Analysis' },
      { icon: 'Shield', label: 'GBV Assessment' },
      { icon: 'Users', label: 'Social Inclusion Research' },
      { icon: 'Heart', label: 'Protection Programme Evaluation' },
      { icon: 'Search', label: 'Equity-Focused Monitoring' },
      { icon: 'MessageCircle', label: 'Community Consultation' },
    ],
    projectTypes: [
      'GBV prevention and response programme evaluations',
      'SRHR access studies for marginalized populations',
      'Child protection programme assessments',
      'Social protection scheme reviews and evaluations',
      'Gender-responsive baseline and endline studies',
    ],
    valueProps: [
      'Strong safeguarding and ethical research practice embedded in all field operations',
      'Extensive experience working with vulnerable and hard-to-reach populations',
      'Mixed-methods and participatory approaches that centre community voices',
      'Actionable recommendations for inclusive, gender-responsive programming',
    ],
    metadata: {
      title: 'Gender, Equity and Social Inclusion Research',
      description:
        'RMCL designs gender-responsive research, GBV assessments, and social inclusion studies to support equitable programme design and policy action.',
    },
    sidebar: {
      ctaTitle: 'Discuss your gender or equity assignment',
      ctaIntro:
        'Our gender and equity specialists are available to discuss research design, evaluation methodology, and safeguarding requirements.',
      relatedInsight: {
        href: '/insights/hiv-key-population-mapping-strategic-implications',
        title: 'HIV Key Population Mapping',
        description: 'Research insight on targeted HIV prevention and service delivery.',
      },
      aboutNote:
        'RMCL has extensive experience working with marginalised communities across Bangladesh including women, PWID, FSW, and refugee populations.',
    },
    ctaStrip: {
      heading: 'Ready to commission a gender or equity study?',
      body: 'Get in touch with our team to discuss how RMCL can support your research or advisory needs.',
    },
    imagePath: null,
  },

  'environment-climate': {
    title: 'Climate & Environmental Research in Bangladesh',
    description:
      'RMCL provides climate change and environmental research consulting in Bangladesh, including climate vulnerability assessment, adaptation research, resilience measurement, environmental baseline studies, disaster risk analysis, and environmental health assessment.',
    overview:
      'Research and Management Consultants Ltd. (RMCL) provides climate change and environmental research consulting for governments, development partners, NGOs, and institutions in Bangladesh and regional contexts. RMCL supports climate vulnerability assessment, adaptation planning, environmental baseline studies, resilience measurement, disaster risk analysis, environmental health research, and programme evaluation. Our work helps clients understand climate and environmental risks, assess community and institutional resilience, evaluate adaptation interventions, and generate evidence for policy, programme design, investment, and national adaptation priorities.',
    coreServices: [
      { icon: 'Cloud', label: 'Climate Vulnerability Assessment' },
      { icon: 'Leaf', label: 'Environmental Baseline Studies' },
      { icon: 'Sun', label: 'Climate Adaptation Planning & Research' },
      { icon: 'Wind', label: 'Climate Resilience Measurement' },
      { icon: 'Compass', label: 'Disaster Risk & Vulnerability Analysis' },
      { icon: 'Map', label: 'Environmental Health Assessment' },
    ],
    projectTypes: [
      'Climate adaptation programme baseline and evaluation studies',
      'Climate vulnerability and resilience assessments',
      'Livelihood resilience studies in climate-vulnerable areas',
      'Environmental and social baseline surveys for development projects',
      'Disaster risk and vulnerability mapping exercises',
      'Community resilience evaluation and programme review',
    ],
    valueProps: [
      'Integrated climate, environmental, and social research expertise',
      'Strong field-based assessment capacity in rural and climate-vulnerable communities',
      'Policy-relevant climate evidence aligned with adaptation and resilience priorities',
      'Practical recommendations for climate programming, environmental management, and development planning',
    ],
    metadata: {
      title: 'Climate Change & Environmental Research Consulting in Bangladesh',
      description:
        'Climate vulnerability assessments, adaptation and resilience research, environmental baselines and disaster risk analysis in Bangladesh.',
    },
    sidebar: {
      ctaTitle: 'Discuss your climate or environmental research assignment',
      ctaIntro:
        'Share your climate, adaptation, resilience, environmental, or disaster-risk research requirements — RMCL can support study design, field assessment, analysis, evaluation, and reporting.',
      relatedInsight: {
        href: '/insights/data-quality-challenges-in-national-surveys',
        title: 'Data Quality in National Surveys',
        description:
          'Research insight on strengthening field evidence, survey systems, and data reliability.',
      },
      aboutNote:
        'RMCL combines climate and environmental research, field assessment, survey implementation, data analysis, and programme evaluation capacity across Bangladesh and regional contexts.',
    },
    ctaStrip: {
      heading: 'Generate evidence for stronger climate and environmental decisions',
      body:
        'RMCL supports climate vulnerability studies, environmental assessments, adaptation research, resilience measurement, and programme evaluation from field design through reporting.',
    },
    imagePath: null,
  },

  technology: {
    title: 'Technology and Digital Solutions Advisory',
    description:
      'RMCL supports technology-enabled programmes through digital systems advisory, ICT implementation planning, data platform design, and strategic technology assessments.',
    overview:
      'RMCL helps public sector, NGO, and development clients plan and assess technology investments that support research, operations, and service delivery. Our work spans requirements analysis, digital platform and data system design, ICT procurement support, and implementation readiness — bridging technical specialists with programme teams to reduce risk and improve outcomes.',
    coreServices: [
      { icon: 'Cpu', label: 'Digital & ICT Strategy Advisory' },
      { icon: 'Database', label: 'Data Platform & Architecture Design' },
      { icon: 'Cloud', label: 'Cloud & Application Roadmapping' },
      { icon: 'ShieldCheck', label: 'Security & Resilience Review' },
      { icon: 'Layers', label: 'Systems Integration Planning' },
      { icon: 'LineChart', label: 'Technology Programme Monitoring' },
    ],
    projectTypes: [
      'Digital transformation and ICT readiness assessments',
      'Enterprise and programme data system scoping',
      'Software selection and requirements documentation',
      'Technology feasibility studies for development projects',
      'Post-implementation review and optimisation support',
    ],
    valueProps: [
      'Practical technology guidance grounded in development and research operations',
      'Clear documentation for procurement, implementation, and governance',
      'Balanced view of usability, security, sustainability, and cost',
      'Coordination with vendors, in-house teams, and external advisors',
    ],
    metadata: {
      title: 'Technology & Digital Solutions Advisory',
      description:
        'Digital and ICT strategy, data platform design, systems integration planning and technology programme monitoring for development programmes.',
    },
    sidebar: {
      ctaTitle: 'Discuss your technology or digital project',
      ctaIntro:
        'Our technology advisory team is available to discuss scope, architecture options, and implementation planning.',
      relatedInsight: {
        href: '/insights/optimizing-immunization-data-systems',
        title: 'Optimizing Immunization Data Systems (EPI)',
        description: 'Case snapshot on data systems and reporting improvements.',
      },
      aboutNote:
        'RMCL works with institutional clients on technology planning alongside research, MEAL, and field programmes.',
    },
    ctaStrip: {
      heading: 'Ready to commission a technology assessment?',
      body: 'Get in touch with our team to discuss how RMCL can support your research or advisory needs.',
    },
    imagePath: null,
  },

    'education-tvet-skills': {
    title: 'Education, TVET & Skills Consulting in Bangladesh',
    description:
      'RMCL provides education, TVET, skills development, and workforce development consulting in Bangladesh, including labour market assessments, skills gap studies, competency analysis, training needs assessments, workforce readiness research, and programme evaluation.',
    overview:
      'Research and Management Consultants Ltd. (RMCL) supports governments, development partners, training institutions, NGOs, and education-sector stakeholders with research and advisory services across education, technical and vocational education and training (TVET), skills development, employability, and workforce development. Our work includes labour market assessments, skills gap studies, competency and curriculum reviews, training needs assessments, workforce readiness studies, employment pathway analysis, and programme evaluation. The evidence generated supports education system strengthening, industry alignment, workforce planning, investment decisions, and improved transition from training to employment.',
    coreServices: [
      { icon: 'BookOpen', label: 'Education System & Policy Assessment' },
      { icon: 'Briefcase', label: 'Labour Market Assessment' },
      { icon: 'ClipboardCheck', label: 'Skills Gap & Demand Analysis' },
      { icon: 'GraduationCap', label: 'TVET & Training Needs Assessment' },
      { icon: 'Users', label: 'Workforce Readiness & Employability Research' },
      { icon: 'Wrench', label: 'Education & Skills Programme Evaluation' },
    ],
    projectTypes: [
      'Education and TVET programme baseline and endline evaluation studies',
      'Skills development and workforce development programme assessments',
      'Labour market demand and supply analysis',
      'Youth employment, employability, and school-to-work transition studies',
      'Training needs and workforce readiness assessments',
      'Curriculum and competency framework relevance reviews',
    ],
    valueProps: [
      'Integrated education, TVET, skills, and labour market research capacity',
      'Practical workforce development insights grounded in field and employer evidence',
      'Stakeholder consultation with training institutions, employers, government agencies, and programme partners',
      'Evidence-based recommendations for education, TVET, employability, and workforce system strengthening',
    ],
    metadata: {
      title: 'Education, TVET & Workforce Development Consulting in Bangladesh',
      description:
        'Labour market assessments, skills gap analysis, training needs assessments and evaluations of education and TVET programmes in Bangladesh.',
    },
    sidebar: {
      ctaTitle: 'Discuss your education, TVET, or workforce assignment',
      ctaIntro:
        'Share your education, skills development, labour market, employability, or TVET research needs — RMCL can support assessment design, field research, evaluation, and strategic analysis.',
      relatedInsight: {
        href: '/insights/data-quality-challenges-in-national-surveys',
        title: 'Data Quality in National Surveys',
        description:
          'Research insight relevant to large-scale education, labour market, and workforce survey implementation.',
      },
      aboutNote:
        'RMCL combines education and TVET research, labour market assessment, programme evaluation, workforce development expertise, and field implementation capacity.',
    },
    ctaStrip: {
      heading: 'Build stronger education, skills, and workforce programmes with evidence',
      body:
        'RMCL supports education, TVET, labour market, employability, and workforce development assignments from research design through analysis and strategic recommendations.',
    },
    imagePath: null,
  },

  evaluation: {
    title: 'Independent Programme Evaluation Firm in Bangladesh',
    description:
      'RMCL is an independent evaluation firm in Bangladesh, conducting baseline, midline, endline, process, outcome and impact evaluations for development partners, UN agencies, NGOs and government programmes.',
    overview:
      'Research and Management Consultants Ltd. (RMCL) designs and delivers independent evaluations of development and humanitarian programmes in Bangladesh and East Africa. Evaluations are structured around the OECD-DAC criteria of relevance, coherence, effectiveness, efficiency, impact and sustainability, and combine household surveys, key informant interviews, focus group discussions and document review. RMCL has evaluated GBV prevention and protection work in the Rohingya refugee response in Cox’s Bazar and conducted a nationwide evaluation of employment-focused interventions for the Department of Social Services, producing findings suited to donor reporting, programme adaptation and policy decisions.',
    coreServices: [
      { icon: 'ClipboardList', label: 'Baseline, Midline & Endline Evaluations' },
      { icon: 'LineChart', label: 'Outcome & Impact Evaluation' },
      { icon: 'Search', label: 'Process & Formative Evaluation' },
      { icon: 'Users', label: 'Mixed-Methods Field Assessment' },
      { icon: 'Scale', label: 'OECD-DAC Criteria Evaluation' },
      { icon: 'FileSearch', label: 'Evaluation Reports & Learning Briefs' },
    ],
    projectTypes: [
      'Endline evaluations of humanitarian and protection programmes',
      'National evaluations of livelihood and social protection interventions',
      'Baseline assessments for justice, child protection and agriculture programmes',
      'Outcome and sustainability assessments for programme close-out',
    ],
    relatedWork: [
      {
        href: '/insights/humanitarian-refugee-protection-and-community-resilience-endline-evaluation-at-rohingya-camps',
        title: 'Refugee Protection & Community Resilience Endline Evaluation, Rohingya Camps',
        description:
          'Endline evaluation of a GBV-focused project in Cox’s Bazar, assessing effectiveness, outcomes and sustainability.',
      },
      {
        href: '/insights/livelihood-national-evaluation-of-employment-centric-interventions',
        title: 'National Evaluation of Employment-Centric Interventions',
        description:
          'Nationwide evaluation for the Department of Social Services of employment-focused livelihood and social protection interventions.',
      },
      {
        href: '/case-studies/csec-baseline-study-bangladesh',
        title: 'CSEC Baseline Study in Bangladesh',
        description:
          'Mixed-method baseline of the criminal justice system response to commercial sexual exploitation of children across four divisions.',
      },
      {
        href: '/case-studies/agriculture-baseline-survey-bangladesh',
        title: 'Agriculture Baseline Survey in Bangladesh',
        description: 'Baseline survey and field research establishing starting-point evidence for programme comparison.',
      },
    ],
    valueProps: [
      'Independent of programme implementation, so findings stand up to donor and stakeholder scrutiny',
      'Evaluation designs aligned with OECD-DAC criteria and donor reporting requirements',
      'In-house field teams for household surveys, interviews and focus groups',
      'Experience in humanitarian, refugee and hard-to-reach settings',
    ],
    metadata: {
      title: 'Independent Programme Evaluation Firm in Bangladesh',
      description:
        'Independent baseline, endline, process and impact evaluations for donor, UN, NGO and government programmes in Bangladesh, using OECD-DAC criteria.',
    },
    sidebar: {
      ctaTitle: 'Commission an evaluation',
      ctaIntro:
        'Share your terms of reference: RMCL can support evaluation design, inception, fieldwork, analysis and reporting.',
      relatedInsight: {
        href: '/services/monitoring-evaluation',
        title: 'Monitoring & Evaluation Consulting',
        description: 'MEAL systems, third-party monitoring and results-based management support.',
      },
      aboutNote:
        'RMCL has been conducting research and evaluation assignments since 2018 from offices in Dhaka and Nairobi.',
    },
    ctaStrip: {
      heading: 'Need an independent evaluation?',
      body: 'Get in touch with our team to discuss your evaluation scope, timeline and reporting requirements.',
    },
    imagePath: null,
  },
} satisfies Record<string, Service>

export function getServiceBySlug(slug: string): Service | null {
  if (!slug) return null
  const entry = services[slug as keyof typeof services]
  return entry !== undefined ? entry : null
}

export function getAllServiceSlugs(): string[] {
  return Object.keys(services)
}
