import { permanentRedirect } from 'next/navigation'

// No standalone Insights index yet (see audits/ action plan #16); point search engines at the homepage section permanently.
export default function InsightsPage() {
  permanentRedirect('/#insights')
}
