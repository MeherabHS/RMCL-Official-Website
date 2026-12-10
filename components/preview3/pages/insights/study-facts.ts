/**
 * "Study at a glance" facts for the CMS insight posts, keyed by post slug. Every value is printed on the
 * report's cover (public/uploads, shown as each post's image) or stated in the post's own text on the live
 * site; nothing is estimated. Posts without an entry simply show no panel.
 *
 * Kept in code rather than the database so the facts ship with the design; move them into the CMS if
 * editors need to change them.
 *
 * Krishak Smart Card scale: about 22 million farmer families. Verified 10 Dec 2026 against the live site
 * (the needs-assessment post says 22 million twice; the technology post says 22 million in its title)
 * and public reporting on the PARTNER-era card (22 million IDs; 2.27 crore farmers). The technology
 * post's "25 million" (summary and overview) matches no source and should be corrected in the CMS.
 */
export type StudyFacts = {
  /** Report title as printed on the cover */
  report: string
  type: string
  commissionedBy: string
  funder?: string
  partners?: string
  programme?: string
  coverage?: string
  /** Month and year on the cover */
  published?: string
}

export const STUDY_FACTS: Record<string, StudyFacts> = {
  'agriculture-national-farmers-needs-assessment-for-digital-transformation': {
    report: 'Background Research on Operationalization of the Krishak Smart Card (KSC)',
    type: 'National needs assessment (mixed methods)',
    commissionedBy: 'Department of Agricultural Extension, Ministry of Agriculture',
    funder: 'World Bank',
    programme: 'PARTNER: Program on Agricultural and Rural Transformation for Nutrition, Entrepreneurship, and Resilience in Bangladesh',
    coverage: 'Nationwide, Bangladesh: about 22 million farmer families',
    published: 'February 2025',
  },
  'technology-advisory-develop-policy-and-guidelines-for-22-million-farmers-card-initiative': {
    report: 'Guidelines for Big Data Management on KDFS Data Repository',
    type: 'Policy, regulatory and technical assistance',
    commissionedBy: 'Department of Agricultural Extension, Ministry of Agriculture',
    funder: 'World Bank',
    programme: 'PARTNER, Krishok (Krishak) Smart Card initiative',
    coverage: 'Nationwide, Bangladesh: about 22 million farmer families',
    published: 'March 2025',
  },
  'prevalence-study-nationwide-drug-abuse-and-associated-factors-study-in-bangladesh': {
    report: 'Estimation of the Number and Category of Persons Abusing Drugs and Associated Factors: A Nationwide Study in Bangladesh',
    type: 'National prevalence study',
    commissionedBy: 'Department of Narcotics Control, Ministry of Home Affairs',
    partners: 'Department of Virology, Bangladesh Medical University',
    coverage: 'Nationwide, Bangladesh',
    published: 'June 2025',
  },
  'hidden-population-rsra-among-people-who-inject-drugs-pwids-and-female-sex-workers-fsws': {
    report: 'Rapid Situation and Response Assessment among People Who Inject Drugs and Female Sex Workers in 14 Districts of Bangladesh',
    type: 'Rapid situation and response assessment (mixed methods, GIS mapping)',
    commissionedBy: 'Save the Children',
    coverage: '14 districts of Bangladesh',
    published: 'December 2024',
  },
  'health-systems-guideline-for-prison-health-interventions-in-bangladesh': {
    report: 'Guideline for Prison Health Interventions in Bangladesh',
    type: 'National guideline development',
    commissionedBy: 'Department of Prisons, Ministry of Home Affairs',
    coverage: 'Prisons across Bangladesh',
    published: 'March 2025',
  },
  'public-health-urban-health-facility-survey-in-bangladesh': {
    report: 'Report on Health Facility Survey in Urban Area',
    type: 'Health facility survey',
    commissionedBy: 'Local Government Division, Ministry of Local Government, Rural Development and Cooperatives',
    partners: 'Strengthening of Urban Local Bodies (ULBs); GOPA Worldwide Consultants',
    programme: 'Urban Primary Health Care Service Delivery Project-II (UPHCSDP-II)',
    coverage: 'City corporations and municipalities, Bangladesh',
    published: 'September 2023',
  },
  'humanitarian-refugee-protection-and-community-resilience-endline-evaluation-at-rohingya-camps': {
    report:
      'End-line Evaluation: Enhancement of Protection Mechanism and Community Resilience Against Gender-based Violence (GBV) at Refugee Camp and Host Community in Cox’s Bazar, Bangladesh',
    type: 'End-line evaluation',
    commissionedBy: 'World Vision Bangladesh',
    funder: 'World Vision Japan',
    coverage: 'Rohingya refugee camps and host communities, Cox’s Bazar',
    published: '2023',
  },
  'livelihood-national-evaluation-of-employment-centric-interventions': {
    report: 'Evaluating the Impact of Employment-Centric Interventions by the Department of Social Services',
    type: 'National impact evaluation',
    commissionedBy: 'Department of Social Services, Ministry of Social Welfare',
    coverage: 'Nationwide, Bangladesh (interventions before December 2022)',
  },
  'rmg-sector-child-development-and-stem-opportunities-baseline-study': {
    report: 'Baseline Report: Collective Impact on Future of Work in Bangladesh (OPORAJITA) project',
    type: 'Baseline study',
    commissionedBy: 'Save the Children',
    funder: 'H&M Foundation',
    coverage: 'Ready-made garment (RMG) sector communities, Bangladesh',
    published: 'May 2023',
  },
}

/** Rows for the panel, in reading order, skipping facts a study does not have. */
export function factRows(f: StudyFacts): [string, string][] {
  const rows: [string, string | undefined][] = [
    ['Report', f.report],
    ['Study type', f.type],
    ['Commissioned by', f.commissionedBy],
    ['Funded by', f.funder],
    ['Programme', f.programme],
    ['In partnership with', f.partners],
    ['Coverage', f.coverage],
    ['Published', f.published],
  ]
  return rows.filter((r): r is [string, string] => Boolean(r[1]))
}
