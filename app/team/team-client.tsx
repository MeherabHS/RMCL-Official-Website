'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { User, ChevronRight, X, CheckCircle2, ArrowRight } from 'lucide-react'

interface UIMember {
  id: string
  name: string
  role: string
  department: string
  profileTag?: string
  imageUrl: string
  bio: string
  expertise: string[]
}

const members: UIMember[] = [
  {
  id: 'furkan-hossain',
  name: 'Furkan Hossain',
  role: 'Chairman & CEO',
  department: 'Public Health',
  profileTag: 'Public Health',
  imageUrl: '/assets/furkan-hossain.png',
  bio: 'Furkan Hossain is the Chairman and CEO of Research and Management Consultants Ltd. He has more than 25 years of experience in academia, public health, research, and project implementation. His expertise includes large-scale public health studies, monitoring and evaluation of development programmes, data quality assurance, and Health IT solutions. He has led cross-border research, national surveys, HIV and key population studies, drug abuse research, and programme evaluations in Bangladesh, Myanmar, India, Hong Kong, and Kenya, maintaining high standards of methodological rigour, research quality, and report writing.',
  expertise: [
    'Public Health Research',
    'Monitoring and Evaluation',
    'HIV and Key Population Studies',
    'Drug Abuse and Harm Reduction Research',
    'Data Quality Assurance',
    'Health IT Solutions and Research Reporting',
  ],
 },
  {
    id: 'may-maloba',
    name: 'Dr. May H. Maloba',
    role: 'Country Director, RMCL Kenya',
    department: 'Public Health',
    profileTag: 'Public Health',
    imageUrl: '/assets/may-maloba.png',
    bio: 'Dr. May H. Maloba is Country Director of RMCL Kenya and an accomplished public health professional with over 20 years of experience in research, health systems strengthening, and programme leadership. She provides strategic direction for RMCL’s Kenya operations, regional expansion, resource mobilization, and cross-sectoral partnerships across East Africa. Her work spans maternal and child health, HIV/AIDS, pediatric HIV treatment, cervical cancer prevention, capacity building, policy engagement, and sustainable health program delivery.',
    expertise: [
      'Public Health Research & Systems Strengthening',
      'HIV/AIDS Prevention & Pediatric HIV Treatment',
      'Project Design, Implementation & Evaluation',
      'Maternal, Newborn & Child Health',
      'Cervical Cancer Screening & Management',
      'Policy Engagement, Advocacy & Partnerships',
    ],
  },
  {
    id: 'tajul-islam',
    name: 'Prof. Dr. Mohammad Tajul Islam',
    role: 'Senior Advisor (Research)',
    department: 'Public Health Research',
    profileTag: 'Public Health Research',
    imageUrl: '/assets/tajul.webp',
    bio: 'Prof. Dr. Mohammad Tajul Islam is a senior public health specialist, researcher, and academic with more than 25 years of experience in national and international health programmes, epidemiological research, health systems strengthening, and capacity development. He has worked extensively with organizations including JICA, UNICEF, WHO, Save the Children, UNFPA, ICDDR,B, and Bangladesh Medical University. He has served as Principal Investigator, Technical Advisor, and Co-Investigator in numerous nationwide studies and programme evaluations related to HIV/AIDS, maternal and neonatal health, communicable disease surveillance, hospital quality improvement, and operational research in Bangladesh.',
    expertise: [
      'Public Health Research',
      'HIV/AIDS & Key Population Studies',
      'Operational Research',
      'Epidemiology & Surveillance',
      'Maternal & Neonatal Health',
      'National Survey Management',
    ],
  },
  {
    id: 'kapil-ahmed',
    name: 'Prof. Dr. Md. Kapil Ahmed',
    role: 'Senior Advisor (Evaluations)',
    department: 'Evaluation & Statistics',
    profileTag: 'Evaluation & Statistics',
    imageUrl: '/assets/kapil.png',
    bio: 'Prof. Dr. Md. Kapil Ahmed is a senior statistician, epidemiologist, demographer, and public health evaluation specialist with over 35 years of experience in large-scale surveys, programme evaluations, operational research, and advanced statistical analysis across Bangladesh and internationally. He has worked with organizations including ICDDR,B, USAID-funded programmes, World Vision Bangladesh, BCCP, PKSF, IBTCI-USA, IOM-UK, and multiple government and donor-funded initiatives.',
    expertise: [
      'Monitoring & Evaluation',
      'Demography & Epidemiology',
      'Survey Methodology',
      'Advanced Statistical Analysis',
      'Public Health Evaluations',
      'Impact Assessment',
    ],
  },
  {
    id: 'fakhrul-hasan',
    name: 'Md. Fakhrul Hasan',
    role: 'Managing Director',
    department: 'Strategic Management',
    profileTag: 'Strategic Management',
    imageUrl: '/assets/fakhrul-hasan.png',
    bio: 'Md. Fakhrul Hasan is Managing Director of Research and Management Consultants Ltd., with over a decade of experience in business development, strategic planning, team leadership, and organizational growth. He has led multidisciplinary teams across research, consultancy, and technology sectors, overseeing client acquisition, project delivery, operational efficiency, and stakeholder relations.',
    expertise: [
      'Business Development & Growth Strategy',
      'Project Management & Delivery',
      'Market Research & Analysis',
      'Strategic Planning & Operations',
      'Client Relationship Management',
      'Organizational Leadership',
    ],
  },
  {
    id: 'lutfunnaher-shimul',
    name: 'Lutfunnaher Shimul',
    role: 'Head of Program Operations',
    department: 'Monitoring & Evaluation',
    profileTag: 'Monitoring & Evaluation',
    imageUrl: '/assets/lutfunnaher-shimul.png',
    bio: 'Lutfunnaher Shimul is Head of Program Operations at Research and Management Consultants Ltd., with over 23 years of experience in monitoring and evaluation, research, and project management across the development sector. She has designed evaluation frameworks, research methodologies, data collection tools, and M&E systems for projects covering gender-based violence, climate change, livelihoods, health, HIV/AIDS, and non-formal education.',
    expertise: [
      'Monitoring and Evaluation Systems',
      'Project Planning and Management',
      'Data Collection Tool Design',
      'Research Methodology Design',
      'Evaluation Framework Development',
      'Donor Reporting and Stakeholder Coordination',
    ],
  },
  {
    id: 'rozina-akter',
    name: 'Rozina Akter',
    role: 'Qualitative Expert',
    department: 'Gender & Protection',
    profileTag: 'Gender & Protection',
    imageUrl: '/assets/rozina-akter.png',
    bio: 'Rozina Akter is Qualitative Expert at Research and Management Consultants Ltd., with extensive experience in HIV/AIDS programmes, gender-based violence response, inclusive SRHR, child protection, psychosocial support, case management, and research advocacy. She has supported programs for female sex workers, PWIDs, persons with disabilities, Rohingya refugees, children, women, and vulnerable communities across Bangladesh.',
    expertise: [
      'Gender-Based Violence Response',
      'Inclusive SRHR & Family Planning',
      'Case Management & Community Outreach',
      'HIV/AIDS Program Implementation',
      'Child Protection & Psychosocial Support',
      'Research, Training & Advocacy',
    ],
  },
  {
    id: 'golam-rahman',
    name: 'Engr. Golam Rahman',
    role: 'Executive Director',
    department: 'Engineering & Operations',
    profileTag: 'Engineering & Operations',
    imageUrl: '/assets/golam-rahman.png',
    bio: 'Engr. Golam Rahman is Executive Director at Research and Management Consultants Ltd., with extensive experience in engineering, project management, and operational leadership across energy and industrial sectors. He has managed large-scale projects in HVAC systems, power generation, electrical systems, and renewable energy solutions, combining technical expertise with strong business development and client engagement capabilities.',
    expertise: [
      'Engineering Project Management',
      'Renewable Energy Solutions',
      'Operations & Quality Assurance',
      'HVAC, Power & Electrical Systems',
      'Sales & Technical Marketing',
      'Team Leadership & Coordination',
    ],
  },
  {
  id: 'mohd-habibur-rahman',
  name: 'Engr. Mohd Habibur Rahman',
  role: 'Technical Expert - TVET Strategy, CBTA and Management Expert',
  department: 'TVET & Skills Development',
  profileTag: 'TVET & CBTA',
  imageUrl: '/assets/habibur.png',
  bio: 'Engr. Mohd Habibur Rahman is a senior TVET, Competency-Based Training and Assessment, and labour-market development specialist with more than 25 years of experience. He has led major skills development programmes, curriculum and competency-standard development, training of trainers, labour-market assessments, institutional capacity building, and employment-support initiatives. He has worked with UCEP Bangladesh, GIZ-supported programmes, government agencies, and international development partners. He holds an M.Sc. in Petroleum and Mineral Resources Engineering from BUET, a B.Sc. in Mechanical Engineering, an MBA in Human Resource Management, and a postgraduate diploma in Development Planning.',
  expertise: [
    'TVET Strategy and Programme Management',
    'Competency-Based Training and Assessment',
    'Competency Standards and Curriculum Development',
    'Training of Trainers and Institutional Capacity Building',
    'Labour-Market and Skills-Demand Assessment',
    'Industry Linkages and Employment Support',
  ],
},
{
  id: 'sheikh-mohammad-shafiul-islam',
  name: 'Md. Enamul Haque',
  role: 'Technical Expert – AI, TVET & Capacity Building',
  department: 'TVET & Communication',
  profileTag: 'TVET Module Development',
  imageUrl: '/uploads/enamul.jpeg',
  bio: 'Md. Enamul Haque is an AI, TVET and Capacity Building Specialist with over 15 years of experience in skills development, entrepreneurship, enterprise development, business management and digital transformation. He is an ILO-certified and licensed SIYB Master Trainer, CBT&A Master Trainer, and APACC International Accreditor and Institutional Evaluator. He has trained more than 5,000 individuals, including over 800 trainers, and worked with ILO, UNDP, FAO, UNICEF, GIZ, Swisscontact and other international development partners. His expertise includes AI integration, AI-driven TVET, institutional capacity building, quality assurance, entrepreneurship and skills-gap assessment.',
  expertise: [
    'TVET Training Module and Learning-Material Development',
    'Strategic and Development Communication',
    'Employment and Labour-Market Research',
    'Training Design and Facilitation',
    'Programme Evaluation and Documentation',
    'Stakeholder Engagement and Communication Strategy',
  ],
},
{
  id: 'md-omar-faruk',
  name: 'Md. Omar Faruk',
  role: 'Technical Expert – TVET and Skills Development',
  department: 'TVET & Skills Development',
  profileTag: 'TVET & Skills Development',
  imageUrl: '/assets/faruk.jpeg',
  bio: 'Md. Omar Faruk is a seasoned workforce development and TVET specialist with over 18 years of experience in designing and leading industry-driven skills development, employability, entrepreneurship, and workforce development initiatives. He has worked with UCEP Bangladesh, Winrock International, Wadhwani Foundation, and as a consultant for GIZ, ILO, FAO, UNDP, the Bangladesh Red Crescent Society, and other development partners. He has successfully led and implemented multiple donor-funded programmes in TVET, skills development, employability, entrepreneurship, private sector engagement, institutional capacity building, and AI-enabled workforce development. His experience includes projects supported by the Government of Bangladesh, ADB, the World Bank, SDC, FCDO, GIZ, the European Union, the Australian High Commission, and UN agencies. He holds a Master’s in Development Studies and a Bachelor’s in Computer Science and Engineering. His professional qualifications include certifications in Project Management from ProfQual, United Kingdom; Competency-Based Training and Assessment through NSDA, BTEB, and TAFE Australia; Start and Improve Your Business and Entrepreneurship Development through ILO; Leadership and Change Management from IBA, University of Dhaka; Generative AI from Wadhwani Foundation; Resource Mobilization from MDF Asia; and Financial Sustainability of TVET from Woord en Daad, the Netherlands.',
  expertise: [
    'TVET System Strengthening and Skills Development',
    'Employability and Entrepreneurship Development',
    'Competency-Based Training and Assessment',
    'Curriculum Development and Training of Trainers',
    'AI-Enabled Learning and Digital Skills Integration',
    'Private Sector Engagement and Job Placement',
    'Project Management and Institutional Capacity Building',
    'Stakeholder Engagement, Monitoring and Results-Based Management',
  ],
},
{
  id: 'nafisa-lira-huq',
  name: 'Dr. Nafisa Lira Huq',
  role: 'Qualitative Research Expert',
  department: 'Qualitative Research',
  profileTag: 'Qualitative Research',
  imageUrl: '/assets/nafisa.jpg',
  bio: 'Dr. Nafisa Lira Huq is a senior qualitative researcher, public health specialist, and operations researcher with more than 25 years of experience in health and social research. She has worked with icddr,b, BRAC University, Friendship, and Concerned Women for Family Development, leading and supporting qualitative studies, situation analyses, programme evaluations, and implementation research. Her experience includes HIV and key population research, sexual and reproductive health and rights, adolescent health, violence against children, harmful practices, community dynamics, and reproductive health services. She has served as Principal Investigator, Co-Principal Investigator, Co-Investigator, and qualitative lead, with responsibilities covering protocol and proposal development, ethical and donor review, qualitative tool design, field research, data analysis, reporting, and peer-reviewed publication.',
  expertise: [
    'Qualitative Research Design and Implementation',
    'Public Health and Operations Research',
    'HIV and Key Population Studies',
    'Sexual and Reproductive Health and Rights',
    'Adolescent Health and Child Protection Research',
    'Qualitative Data Analysis and Research Reporting',
  ],
},
  {
    id: 'apurba-deb-roy',
    name: 'Apurba Deb Roy',
    role: 'Head of Participatory Research',
    department: 'Programme Management & Livelihoods',
    profileTag: 'Programme Management & Livelihoods',
    imageUrl: '/assets/apurba.jpeg',
    bio: 'Apurba Deb Roy is the Head of Participatory Research at Research and Management Consultants Ltd. with more than 20 years of experience in development programming, livelihood systems, climate resilience, gender and social inclusion, and community-driven research across Bangladesh, South Asia, and East Africa.',
    expertise: [
      'Livelihood & Socio-economic Research',
      'Climate Resilience & Community Development',
      'Participatory Research (PRA/PLA)',
      'Programme Management & Coordination',
      'Gender & Social Inclusion',
      'Capacity Development & Stakeholder Engagement',
    ],
  },
  {
    id: 'kabir-hossen',
    name: 'Md. Kabir Hossen',
    role: 'MEAL & GIS Specialist',
    department: 'MEAL & Data Systems',
    profileTag: 'MEAL & Data Systems',
    imageUrl: '/assets/kabir.png',
    bio: 'Md. Kabir Hossen is a MEAL and GIS Specialist with over 16 years of experience in public health research, monitoring and evaluation, GIS analytics, injury prevention, nutrition, and data systems management. He has led large-scale monitoring systems, developed digital data collection platforms using REDCap and KoboToolbox, and conducted more than 20 public health research projects.',
    expertise: [
      'Monitoring Evaluation Accountability & Learning (MEAL)',
      'Public Health Research',
      'Data Management & Visualization',
      'GIS & Spatial Analytics',
      'REDCap & KoboToolbox Systems',
      'Digital Monitoring Systems',
    ],
  },
  {
    id: 'mobasharul-islam',
    name: 'S.M. Mobasharul Islam',
    role: 'Head of Monitoring and Evaluation',
    department: 'MEAL & Analytics',
    profileTag: 'MEAL & Analytics',
    imageUrl: '/assets/mbh.jpeg',
    bio: 'S. M. Mobasharul Islam is a senior Health Informatics, MEAL, and Research specialist with over 20 years of experience leading data-driven decision-making initiatives in Bangladesh. As Head of Monitoring and Evaluation at Research and Management Consultants Ltd. (RMCL), he leads evaluation frameworks, monitoring systems, impact assessments, and evidence-generation initiatives for development and public health programmes.',
    expertise: [
      'Monitoring & Evaluation Systems',
      'Impact Evaluation',
      'Public Health Research',
      'Health Informatics & Analytics',
      'Dashboard & Data Visualization',
      'Mixed-Methods Analysis',
    ],
  },
  {
    id: 'asiq-imtiaz-bari',
    name: 'Asiq Imtiaz Bari',
    role: 'Head of Field Implementation',
    department: 'Field Operations',
    profileTag: 'Field Operations',
    imageUrl: '/assets/imt.jpeg',
    bio: 'Asiq Imtiaz Bari serves as the Head of Field Implementation at Research and Management Consultants Ltd. (RMCL). He holds a Master’s degree in Development Studies and brings over 25 years of professional experience in the corporate sector, field operations, and research management. With extensive expertise in coordinating large-scale field activities, stakeholder engagement, team supervision, and operational management, he plays a key role in ensuring effective implementation and quality delivery of RMCL’s research and development projects across Bangladesh.',
    expertise: [
      'Large-scale Field Operations',
      'Stakeholder Coordination',
      'Operational Planning',
      'Research Management',
      'Team Supervision',
      'Programme Implementation',
    ],
  },
  {
    id: 'zahir-rayhan',
    name: 'Zahir Rayhan',
    role: 'Customer Relationship Manager',
    department: 'Client Relations & ICT Support',
    profileTag: 'Client Relations & ICT Support',
    imageUrl: '/assets/zahir.png',
    bio: 'Zahir Rayhan is a customer relationship and ICT support professional with an MBA in Marketing and experience in client relations, software deployment support, customer requirement analysis, B2B marketing, lead generation, and business communication. He has worked with Circle Technology as a Customer Relationship Manager, supporting customized software, mobile application, web application, and ERP-related client services for business and NGO clients.',
    expertise: [
      'Customer Relationship Management',
      'Software Requirement Analysis',
      'ERP and Web Application Support',
      'ICT Client Support',
      'B2B Marketing & Lead Generation',
      'Client Communication & Service Coordination',
    ],
  },
  {
    id: 'jannat-binte-jalal',
    name: 'Jannat Binte Jalal',
    role: 'Research Officer',
    department: 'Environment & Climate',
    profileTag: 'Environment & Climate',
    imageUrl: '/assets/jannat-jalal.png',
    bio: 'Jannat Binte Jalal is a Research Officer with an academic background in Environmental Science and Disaster Management. She has experience in environmental research, climate change adaptation, and public health, working with organizations including CPRD, Dhaka University, and ICDDR,B. Her work involves proposal development, field data collection, data analysis, and technical reporting, with contributions to studies on climate resilience, women’s empowerment, and environmental sustainability.',
    expertise: [
      'Environmental & Climate Research',
      'Data Analysis (SPSS, R-Studio)',
      'Field Research & Data Collection',
      'Climate Change Adaptation',
      'GIS & Spatial Analysis (ArcGIS, ENVI)',
      'Policy Analysis & Research Reporting',
    ],
  },
  {
    id: 'tahsin-raisa',
    name: 'Tahsin S Raisa',
    role: 'Research Officer',
    department: 'Economics & Policy',
    profileTag: 'Economics & Policy',
    imageUrl: '/assets/tahsin-raisa.png',
    bio: 'Tahsin S Raisa is a Research Officer with a Master of Social Science (M.S.S.) in Economics and experience in both academic and applied research. She has conducted qualitative and quantitative studies, developed research instruments, contributed to publications, and supported policy analysis.',
    expertise: [
      'Economic Research & Analysis',
      'Policy Evaluation & Development',
      'Academic Writing & Publications',
      'Quantitative & Qualitative Methods',
      'Data Analysis & Statistical Tools',
      'Curriculum Development & Teaching',
    ],
  },
  {
    id: 'meherab-hossain-shafin',
    name: 'Meherab Hossain Shafin',
    role: 'Junior Data and Research Associate (Intern)',
    department: 'Data Analytics & Forecasting',
    profileTag: 'Data Analytics & Forecasting',
    imageUrl: '/assets/mhs.jpeg',
    bio: 'Meherab Hossain Shafin is a Junior Data and Research Associate (Intern) at RMCL and a Software Engineering student at Daffodil International University. He has strong interests in public health analytics, statistical modelling, time-series forecasting, data engineering, and reproducible research workflows.',
    expertise: [
      'Time-Series Forecasting',
      'Data Engineering Pipelines',
      'Research Data Systems',
      'Public Health Analytics',
      'Statistical Modeling',
      'Reproducible Analytical Workflows',
    ],
  },
]

const deptColors: Record<string, string> = {
  'Public Health': '#3BB1D9',
  'Public Health Research': '#3BB1D9',
  'Evaluation & Statistics': '#3BB1D9',
  'Strategic Management': '#3BB1D9',
  'Monitoring & Evaluation': '#3BB1D9',
  'Gender & Protection': '#3BB1D9',
  'Engineering & Operations': '#3BB1D9',
  'Programme Management & Livelihoods': '#3BB1D9',
  'MEAL & Data Systems': '#3BB1D9',
  'MEAL & Analytics': '#3BB1D9',
  'Field Operations': '#3BB1D9',
  'Client Relations & ICT Support': '#3BB1D9',
  'Environment & Climate': '#3BB1D9',
  'Economics & Policy': '#3BB1D9',
  'Data Analytics & Forecasting': '#3BB1D9',
}

const memberRoleClass = 'text-[#38BDF8]'
const MODAL_ACCENT = '#38BDF8'
const MODAL_ACCENT_BG_SOFT = 'rgba(56, 189, 248, 0.1)'
const MODAL_ACCENT_BORDER_SOFT = 'rgba(56, 189, 248, 0.25)'

function MemberCard({
  member,
  onClick,
  index,
}: {
  member: UIMember
  onClick: () => void
  index: number
}) {
  const accentColor = deptColors[member.department] || '#3BB1D9'

  return (
    <motion.div
      whileHover={{ y: -4, borderColor: `${accentColor}40` }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', bounce: 0.3, duration: 0.4 }}
      onClick={onClick}
      className="group cursor-pointer rounded-xl overflow-hidden"
      style={{
        border: '1px solid rgba(255,255,255,0.07)',
        background: 'rgba(17,30,48,0.6)',
      }}
    >
      <div
        className="relative flex items-center justify-center overflow-hidden"
        style={{
          height: '200px',
          background: 'linear-gradient(135deg, #111e30 0%, #1a2a3e 100%)',
        }}
      >
        {member.imageUrl ? (
          <div className="absolute inset-0 flex items-center justify-center bg-white">
            <Image
              src={member.imageUrl}
              alt={member.name}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              quality={75}
              loading={index < 4 ? 'eager' : 'lazy'}
              fetchPriority={index === 0 ? 'high' : 'auto'}
              className="object-contain object-top"
            />
          </div>
        ) : (
          <>
            <div
              className="absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage:
                  'radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)',
                backgroundSize: '20px 20px',
              }}
            />
            <div className="relative flex flex-col items-center justify-center gap-2">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: `1px solid ${accentColor}30`,
                }}
              >
                <User className="h-8 w-8" style={{ color: `${accentColor}60` }} />
              </div>
            </div>
          </>
        )}

        <div
          className="absolute bottom-0 left-0 right-0 h-16"
          style={{
            background: 'linear-gradient(to top, rgba(17,30,48,0.95), transparent)',
          }}
        />

        <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <div className="flex items-center gap-1 text-[10px]" style={{ color: accentColor }}>
            <span className="tracking-wide">View Profile</span>
            <ChevronRight className="h-3 w-3" />
          </div>
        </div>
      </div>

      <div className="p-4">
        <h3 className="text-white font-semibold text-[14px] leading-snug mb-1">
          {member.name}
        </h3>
        <p className={`text-[12px] ${memberRoleClass}`}>{member.role}</p>
      </div>
    </motion.div>
  )
}

function MemberModal({ member, onClose }: { member: UIMember; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
      style={{ background: 'rgba(7,12,20,0.88)', backdropFilter: 'blur(16px)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.95, filter: 'blur(8px)' }}
        animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
        exit={{ opacity: 0, y: 20, scale: 0.97, filter: 'blur(4px)' }}
        transition={{ type: 'spring', bounce: 0.25, duration: 0.65 }}
        className="relative w-full max-w-2xl rounded-2xl overflow-hidden"
        style={{ background: '#111e30', border: '1px solid rgba(255,255,255,0.09)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex items-start gap-5 p-6 pb-5"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}
        >
          {member.imageUrl ? (
            <div className="relative w-[60px] h-[60px] rounded-xl flex-shrink-0 overflow-hidden bg-white">
              <Image
                src={member.imageUrl}
                alt={member.name}
                fill
                sizes="60px"
                quality={75}
                className="object-cover object-top"
              />
            </div>
          ) : (
            <div
              className="w-[60px] h-[60px] rounded-xl flex items-center justify-center flex-shrink-0"
              style={{
                background: MODAL_ACCENT_BG_SOFT,
                border: `1px solid ${MODAL_ACCENT_BORDER_SOFT}`,
              }}
            >
              <User className="h-7 w-7" style={{ color: MODAL_ACCENT }} />
            </div>
          )}

          <div className="flex-1 min-w-0">
            <h3 className="text-white font-bold text-[18px] leading-tight">{member.name}</h3>
            <p className={`text-[14px] mt-0.5 ${memberRoleClass}`}>{member.role}</p>
            <span
              className="mt-2 inline-block text-[10px] font-medium tracking-[0.15em] uppercase px-2.5 py-1 rounded-full"
              style={{
                color: 'rgba(255,255,255,0.35)',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              {member.profileTag ?? member.department}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-white/30 hover:text-white hover:bg-white/[0.06] transition-all"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 max-h-[60vh] overflow-y-auto">
          <p className="text-[14px] leading-[1.75]" style={{ color: 'rgba(255,255,255,0.58)' }}>
            {member.bio}
          </p>

          {member.expertise.length > 0 && (
            <>
              <div className="my-5 h-px" style={{ background: 'rgba(255,255,255,0.06)' }} />
              <p
                className="text-[10px] tracking-[0.2em] uppercase font-semibold mb-4"
                style={{ color: MODAL_ACCENT }}
              >
                Core Expertise
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {member.expertise.map((item) => (
                  <div key={item} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="h-4 w-4 flex-shrink-0 mt-0.5"
                      style={{ color: MODAL_ACCENT }}
                    />
                    <span
                      className="text-[13px] leading-snug"
                      style={{ color: 'rgba(255,255,255,0.58)' }}
                    >
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function TeamPageClient() {
  const [selectedMember, setSelectedMember] = useState<UIMember | null>(null)

  return (
    <div style={{ background: '#1E90FF', minHeight: '100vh' }}>
      <section className="relative pt-40 md:pt-44 lg:pt-48 pb-16 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at 20% 50%, rgba(59,177,217,0.08) 0%, transparent 60%)',
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <h1 className="text-[clamp(2.4rem,4.5vw,4rem)] font-bold leading-[1.07] tracking-tight mb-5 max-w-3xl">
            <span className="text-white">Expert Practitioners. </span>
            <span className="text-[#112755]">Global Reach.</span>
          </h1>

          <div
            className="w-14 h-[2px] rounded-full mb-5"
            style={{ background: 'linear-gradient(to right, #3BB1D9, rgba(59,177,217,0.3))' }}
          />

          <p className="text-[16px] leading-[1.75] max-w-xl mb-6 text-white/85">
            RMCL&apos;s team of specialist researchers, evaluators, field managers, data analysts,
            and policy advisors brings academic rigor and field-tested expertise to every
            engagement. Select a profile to explore core competencies and methodological
            specializations.
          </p>

          <div className="flex flex-wrap gap-3">
            {([
              ['20', 'Senior Specialists'],
              ['6', 'Practice Areas'],
              ['40+', 'Nations Served'],
            ] as const).map(([val, label]) => (
              <div
                key={label}
                className="flex items-center gap-2 px-4 py-2 rounded-full text-[12px] text-white"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <span className="font-bold">{val}</span>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between mb-8">
            <p className="text-[11px] tracking-[0.2em] font-bold text-white">
              Key Team Members
            </p>
            <p className="text-[12px] text-white/70">Click any card to view profile</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {members.map((member, index) => (
              <MemberCard
                key={member.id}
                member={member}
                index={index}
                onClick={() => setSelectedMember(member)}
              />
            ))}
          </div>

          <div className="mt-20 text-center">
            <div
              className="inline-flex flex-col items-center gap-4 p-8 rounded-2xl"
              style={{
                background: 'rgba(17,30,48,0.6)',
                border: '1px solid rgba(255,255,255,0.07)',
              }}
            >
              <p className="text-[13px]" style={{ color: 'rgba(255,255,255,0.4)' }}>
                Ready to engage RMCL&apos;s expertise for your organization?
              </p>
              <motion.a
                href="/contact"
                whileHover={{ scale: 1.03, boxShadow: '0 0 30px rgba(56,189,248,0.3)' }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#38BDF8] hover:bg-[#1E90FF] text-white font-semibold text-[13px] rounded-xl tracking-wide transition-colors"
              >
                Commence Consultation
                <ArrowRight className="h-4 w-4" />
              </motion.a>
            </div>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selectedMember && (
          <MemberModal member={selectedMember} onClose={() => setSelectedMember(null)} />
        )}
      </AnimatePresence>
    </div>
  )
}