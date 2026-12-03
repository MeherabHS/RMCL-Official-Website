// ── Slug utility ─────────────────────────────────────────────────────────────

import type { Insight } from '@/types'

export function slugify(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

// ── Insights data store ───────────────────────────────────────────────────────
// Key = URL slug for /insights/[slug].
// Use clean slugs — no brackets, acronyms, or special characters in the key.

export const insightsData = {

  'drug-use-trends-in-bangladesh-key-findings': {
    category: 'Research Insight',
    title:    'Drug Use Trends in Bangladesh: Key Findings',
    summary:  'Analysis of national drug use patterns and implications for policy and intervention strategies.',
    overview:
      'Recent national-level studies indicate evolving patterns of stimulant use across urban and peri-urban populations in Bangladesh. The research draws on large-scale quantitative surveys, administrative datasets from treatment centres, and qualitative interviews conducted across six divisions. Findings point to significant shifts in substance type, demographic profile of users, and geographic distribution of drug-related harm — all of which have direct consequences for existing prevention and treatment infrastructure.',
    findings: [
      'Increase in stimulant use among urban youth populations aged 18–30',
      'Regional disparities in access to treatment and harm reduction services',
      'Systematic underreporting in administrative datasets due to stigma and legal risk',
      'Strong correlation between youth unemployment and relapse rates',
      'Low awareness of evidence-based treatment pathways among frontline health workers',
      'Limited integration between drug use data systems and national health information infrastructure',
    ],
    implications: [
      'Strengthen national monitoring systems with standardised data collection protocols across agencies.',
      'Expand targeted harm reduction services in urban and peri-urban clusters identified as high-burden.',
      'Improve data integration across health, law enforcement, and social protection agencies to enable evidence-based targeting.',
      'Invest in training frontline workers on evidence-based treatment referral pathways.',
    ],
    methodology:
      'Mixed-methods approach combining household-level survey data from six divisional sites (n=4,800), administrative records from government and NGO treatment facilities, and in-depth qualitative interviews with key informants including service providers and community representatives. Data collection was conducted between Q1–Q3 2023 with ethical approval from the relevant national ethics committee.',
  },

  'hiv-key-population-mapping-strategic-implications': {
    category: 'Research Insight',
    title:    'HIV Key Population Mapping: Strategic Implications',
    summary:  'Insights from national mapping studies to improve targeted HIV prevention and service delivery.',
    overview:
      'National HIV key population mapping studies in Bangladesh provide critical evidence on the size, distribution, and characteristics of populations at higher risk of HIV infection, including female sex workers, men who have sex with men, transgender and Hijra communities, and people who inject drugs. Recent mapping exercises reveal dynamic geographic shifts, hidden population clusters, and service access gaps that challenge traditional program targeting approaches. These findings have direct implications for optimizing prevention strategies, resource allocation, and service delivery models under national HIV response frameworks.',
    findings: [
      'Mobility of key populations across urban, peri-urban, and transport corridor areas complicates static service delivery models.',
      'Hidden and underrepresented sub-groups remain difficult to estimate due to stigma, legal barriers, and low visibility in formal systems.',
      'Major cities remain important hubs, but secondary towns and border areas are increasingly relevant for HIV prevention planning.',
      'Service coverage gaps persist in high-burden areas, especially where outreach, testing, prevention commodities, and referral systems are limited.',
      'Program data systems often underrepresent informal, mobile, and venue-shifting populations.',
      'Community engagement is essential for improving enumeration accuracy, service uptake, and trust.',
    ],
    implications: [
      'Update HIV prevention planning using regularly refreshed KP mapping data and hotspot validation.',
      'Expand targeted outreach and service delivery in emerging urban, peri-urban, border, and transport corridor locations.',
      'Strengthen community-led mapping, peer outreach, and trust-building mechanisms to reach hidden populations.',
      'Integrate mapping findings into national HIV resource allocation, service coverage targets, and monitoring systems.',
      'Improve referral linkages between outreach services, testing centers, STI care, harm reduction services, and treatment facilities.',
    ],
    methodology:
      'This insight is based on key population mapping approaches combining hotspot identification, community validation, service provider interviews, program data review, and field-level enumeration. Mapping outputs should be interpreted as planning estimates rather than fixed population counts, as KP size and location patterns may shift over time due to mobility, enforcement pressure, stigma, and changes in service access.',
  },

  // Clean slug — no "(EPI)" suffix
  'optimizing-immunization-data-systems': {
    category: 'Case Snapshot',
    title:    'Optimizing Immunization Data Systems (EPI)',
    summary:  'How RMCL supported improvements in EPI data quality, reporting workflows, and decision-use across facility, district, and national levels in Bangladesh.',
    overview:
      'RMCL was engaged to assess and strengthen data management systems under Bangladesh\'s Expanded Programme on Immunization (EPI), one of the country\'s largest and most operationally complex public health delivery platforms. The engagement identified critical gaps in data completeness, validation practices, and downstream use of routine immunization data for programme decision-making. Despite high service delivery volumes, the translation of facility-level data into actionable intelligence at district and national levels remained constrained by fragmented reporting workflows, insufficient data quality governance, and limited institutional capacity for evidence-based programme review. RMCL\'s assessment spanned facility-to-national data flows, identifying systemic bottlenecks and generating recommendations to strengthen the quality, reliability, and practical use of EPI data across all levels of the health system.',
    findings: [
      'Facility-level EPI registers contained systematic inconsistencies in tally recording, denominators, and dropout rate calculations — undermining aggregate data reliability.',
      'Reporting delays at upazila and district levels created a lag between service delivery and national monitoring, reducing the programme\'s ability to respond to coverage gaps in real time.',
      'Validation checkpoints between facility and district data compilations were largely informal and inconsistently applied, creating compounding errors across aggregation levels.',
      'Frontline EPI workers lacked standardized orientation on data recording protocols, leading to significant inter-facility variation in how key indicators were captured and submitted.',
      'Digital reporting tools (DHIS2 and parallel platforms) operated with limited interoperability, generating duplicate data entry burdens and fragmented analytical outputs.',
      'Data review meetings at sub-district level were infrequent and rarely structured to translate findings into operational decisions — limiting accountability and corrective action.',
    ],
    implications: [
      'Establish and enforce standardized EPI data recording and reporting SOPs across all facility tiers, with built-in validation checkpoints at each aggregation level.',
      'Institutionalize quarterly data quality audits at facility, upazila, and district levels, with structured follow-up actions tracked through a national accountability framework.',
      'Consolidate digital reporting pathways to reduce duplication, improve DHIS2 data integrity, and enable real-time sub-national dashboards accessible to programme managers.',
      'Invest in structured, practical capacity building for EPI data officers and health managers — focused on validation procedures, indicator interpretation, and evidence use for decision-making.',
      'Redesign district and upazila review meeting formats to make routine EPI data the primary basis for operational decisions, coverage improvement targeting, and resource reallocation.',
    ],
    methodology:
      'This case snapshot draws on RMCL\'s mixed-methods programme assessment approach, including structured review of routine EPI facility registers and district aggregation records, direct observation of data flow and reporting workflows, in-depth stakeholder consultations with EPI managers at facility, district, and national levels, and technical analysis of digital reporting system configurations. Findings were validated through triangulation of data quality audit results, staff consultations, and comparative analysis of reporting patterns across high- and low-performing districts.',
  },

  'data-quality-challenges-in-national-surveys': {
    category: 'Research Insight',
    title:    'Data Quality Challenges in National Surveys',
    summary:  'Key risks in large-scale survey systems and approaches to strengthen data reliability.',
    overview:
      'Large-scale national surveys in Bangladesh generate critical evidence for government planning, donor programming, and policy development. However, systematic risks in survey design, field operations, data management, and quality assurance can undermine the reliability of findings. RMCL has supported multiple national surveys and has identified recurring operational and methodological challenges that, if unaddressed, compromise data integrity and the utility of survey evidence for decision-making.',
    findings: [
      'Field-level data collection inconsistencies arising from inadequate enumerator training and supervision lead to measurement error across survey sites.',
      'Back-check and validation processes are often under-resourced, allowing data entry errors to persist through to final analysis datasets.',
      'Survey instrument design — particularly skip patterns and locally ambiguous terminology — frequently generates systematic response bias.',
      'Data management workflows lack clear version control and audit trails, creating risks of undetected manipulation or processing errors.',
      'Sampling frame gaps and low response rates in specific geographic or demographic clusters introduce selection bias that is rarely disclosed in final reports.',
      'Limited use of real-time field monitoring tools reduces the ability to identify and correct quality issues during active data collection.',
    ],
    implications: [
      'Invest in structured enumerator training and standardised supervision protocols before and during field operations.',
      'Establish mandatory back-check and data quality audit procedures as a non-negotiable component of survey budgets and timelines.',
      'Pre-test survey instruments with target populations and revise based on cognitive interview findings to reduce measurement error.',
      'Adopt digital data collection platforms with built-in validation rules, skip logic enforcement, and real-time field monitoring dashboards.',
      'Document and disclose sampling frame limitations and non-response patterns transparently in all published survey reports.',
    ],
    methodology:
      'This insight draws on RMCL\'s operational experience managing and auditing large-scale national surveys across public health, social development, and agricultural sectors. Findings reflect systematic review of survey protocols, data quality audit reports, enumerator performance records, and post-survey data validation exercises conducted across multiple programme contexts.',
  },

  'agriculture-baseline-study-lessons-learned': {
    category: 'Case Snapshot',
    title:    'Agriculture Baseline Study: Lessons Learned',
    summary:  'Field-level insights from large-scale baseline surveys in agricultural systems.',
    overview:
      'RMCL has conducted baseline surveys across agricultural programme areas in Bangladesh, generating foundational data for project monitoring and evaluation frameworks. These assignments have revealed operational and methodological challenges specific to rural and agricultural data collection contexts, including access constraints, seasonal variability, crop diversification across zones, and the reliability of smallholder self-reporting. Key lessons from these engagements inform improved baseline design and field management for future agricultural research assignments.',
    findings: [
      'Seasonal timing of baseline data collection significantly affects reported income, asset, and production data — misaligned baselines create invalid comparisons at endline.',
      'Smallholder households systematically underreport landholding sizes and crop yields due to land tenure insecurity and fear of programme eligibility consequences.',
      'Geographic zone heterogeneity within programme areas requires stratified sampling and disaggregated analysis rather than pooled programme-level averages.',
      'Enumerator familiarity with agricultural terminology and cropping systems varies significantly, generating inconsistency in key production and input use indicators.',
      'Household roster and beneficiary list mismatches between implementing agencies and survey frames result in undercoverage of target populations.',
      'Control group contamination in quasi-experimental designs is prevalent in densely populated agricultural areas where programme and non-programme households interact closely.',
    ],
    implications: [
      'Time baseline surveys to capture representative agricultural conditions — avoid data collection during peak harvest or lean season unless the assessment explicitly requires seasonal capture.',
      'Develop and pilot locally adapted agricultural measurement modules with enumerators familiar with the specific cropping systems of target areas.',
      'Apply stratified random sampling by agro-ecological zone or livelihood system type rather than administrative boundaries alone.',
      'Establish formal beneficiary list reconciliation processes between the survey sampling frame and implementing partner programme registers before field deployment.',
      'Document and disclose control group characteristics and geographic proximity to treatment areas in all baseline reports.',
    ],
    methodology:
      'This case snapshot is informed by RMCL\'s experience managing agricultural baseline surveys across multiple donor-funded programmes in Bangladesh. Methods include probability-based household surveys, agricultural production module design, enumerator training, field supervision, and post-collection data quality audits. Lessons are drawn from operational reviews, field debriefs, and data validation exercises conducted across programme sites.',
  },

  'strengthening-drug-monitoring-systems': {
    category: 'Policy Brief',
    title:    'Strengthening Drug Monitoring Systems in Bangladesh',
    summary:  'Policy recommendations for building a robust national drug surveillance system.',
    overview:
      'Bangladesh requires a stronger, integrated drug monitoring system to track emerging substances, geographic hotspots, treatment demand, relapse patterns, and policy impact. Current information sources are often fragmented across enforcement, treatment, health, and community-level systems, limiting the ability of decision-makers to respond quickly and allocate resources effectively. A national drug monitoring system should combine routine administrative data, periodic surveys, treatment center reporting, early warning indicators, and community intelligence into a unified evidence platform.',
    findings: [
      'Existing drug-related data systems are fragmented across multiple agencies and reporting formats.',
      'Emerging stimulant use, including yaba and other synthetic substances, requires faster early warning mechanisms.',
      'Treatment and rehabilitation data are not consistently linked with prevention, enforcement, and public health systems.',
      'Regional hotspot analysis remains limited due to inconsistent geographic reporting and weak data integration.',
      'Relapse, recovery, and treatment outcome indicators are not routinely monitored at national scale.',
      'Limited use of digital dashboards reduces the ability to translate data into timely policy and program decisions.',
    ],
    implications: [
      'Establish a national drug monitoring framework led by the Department of Narcotics Control with clear data governance protocols.',
      'Integrate data from enforcement, treatment, health, social services, and research systems into a unified reporting platform.',
      'Develop early warning indicators for emerging substances, regional hotspots, and changes in user profiles.',
      'Strengthen digital dashboards to support evidence-based planning, resource allocation, and program monitoring.',
      'Institutionalize periodic national surveys and rapid assessments to complement routine administrative data.',
    ],
    methodology:
      'This policy brief is informed by national drug research, administrative data review, stakeholder consultations, and analysis of prevention, treatment, and enforcement information systems. The proposed monitoring approach combines routine reporting, periodic survey evidence, hotspot mapping, and early warning indicators to support a more coordinated national response.',
  },

} satisfies Record<string, Insight>

export function getInsight(slug: string): Insight | null {
  const insight = insightsData[slug]
  return insight !== undefined ? insight : null
}
