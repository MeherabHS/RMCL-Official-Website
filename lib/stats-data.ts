/**
 * Single source of truth for homepage metrics (hero + about stats band).
 */
export type HomepageStat = {
  value: number
  suffix: string
  label: string
}

export const HOMEPAGE_STATS: readonly HomepageStat[] = [
  { value: 56, suffix: '+', label: 'Projects Completed' },
  { value: 30, suffix: '+', label: 'Clients Served' },
  { value: 10, suffix: '+', label: 'Industries Served' },
  { value: 8, suffix: '+', label: 'Years of Excellence' },
]
