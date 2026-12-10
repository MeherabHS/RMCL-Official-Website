/** Lucide icon name as stored in `lib/services-data` */
export interface ServiceCoreOffering {
  icon: string
  label: string
}

export interface ServiceMetadata {
  title: string
  description: string
}

export interface ServiceRelatedInsightLink {
  href: string
  title: string
  description: string
}

export interface ServiceSidebar {
  ctaTitle: string
  ctaIntro: string
  relatedInsight: ServiceRelatedInsightLink
  aboutNote: string
}

export interface ServiceCtaStrip {
  heading: string
  body: string
}

export interface Service {
  title: string
  description: string
  overview: string
  coreServices: ServiceCoreOffering[]
  projectTypes: string[]
  valueProps: string[]
  metadata: ServiceMetadata
  sidebar: ServiceSidebar
  ctaStrip: ServiceCtaStrip
  /** Local path under `/public` when set, e.g. `/assets/service-x.jpeg` */
  imagePath: string | null
  /** Optional list of past assignments (insights / case studies) shown as links. */
  relatedWork?: ServiceRelatedInsightLink[]
}

/** Homepage “service line” deep-dive pages (`/service-lines/[slug]`) — multi-paragraph overview. */
export interface ServiceLine {
  metadata: ServiceMetadata
  title: string
  description: string
  overviewParagraphs: string[]
  coreServices: ServiceCoreOffering[]
  projectTypes: string[]
  valueProps: string[]
  sidebar: ServiceSidebar
  ctaStrip: ServiceCtaStrip
}

export type InsightCategory = 'Research Insight' | 'Case Snapshot' | 'Policy Brief'

export interface Insight {
  category: InsightCategory
  title: string
  summary: string
  overview: string
  findings: string[]
  implications: string[]
  methodology: string
}
