/**
 * The team the public pages show: the admin database once the built-in team has been imported,
 * otherwise the built-in list in lib/team-data.ts. Both Team pages (live and round 3) read this.
 */
import { getTeamMembers, type TeamMemberData } from '@/lib/cms-data'
import { LEAD_IDS, members as builtIn, type TeamMember } from '@/lib/team-data'

// Transparent pixel: a member saved without a photo shows the card's grey background instead of breaking.
const NO_PHOTO = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=='

export function toPublicMember(m: TeamMemberData): TeamMember {
  return {
    id: m.id,
    name: m.name,
    role: m.role,
    department: m.department,
    profileTag: m.profileTag || undefined,
    imageUrl: m.imageUrl || NO_PHOTO,
    bio: m.bio,
    expertise: m.expertise.split('\n').map((x) => x.trim()).filter(Boolean),
  }
}

export async function getPublicTeam(): Promise<{ all: TeamMember[]; leads: TeamMember[]; rest: TeamMember[]; fromDb: boolean }> {
  const db = await getTeamMembers().catch(() => null)
  if (db) {
    // Database order is the admin's order; "featured" people get the leadership cards.
    const all = db.map(toPublicMember)
    const leadIds = new Set(db.filter((m) => m.featured).map((m) => m.id))
    return { all, leads: all.filter((m) => leadIds.has(m.id)), rest: all.filter((m) => !leadIds.has(m.id)), fromDb: true }
  }
  const leads = LEAD_IDS.map((id) => builtIn.find((m) => m.id === id)).filter((m): m is TeamMember => Boolean(m))
  return { all: builtIn, leads, rest: builtIn.filter((m) => !LEAD_IDS.includes(m.id)), fromDb: false }
}
