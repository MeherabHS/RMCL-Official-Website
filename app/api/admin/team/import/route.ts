/* eslint-disable @typescript-eslint/no-explicit-any */
/**
 * POST: copy the built-in team (lib/team-data.ts) into the database and switch the public Team pages
 * to the database. Adds only people not already there (matched by name), so admin edits are never
 * overwritten and running it twice is harmless. Leaders are imported as "featured", in page order.
 */
import { NextRequest, NextResponse } from 'next/server'
import { refreshSite } from '@/lib/cms-revalidate'
import { CMS_TAGS } from '@/lib/cms-data'
import { prisma } from '@/lib/db'
import { isAuthenticated } from '@/lib/auth'
import { verifyCsrf } from '@/lib/security'
import { LEAD_IDS, members } from '@/lib/team-data'

export const dynamic = 'force-dynamic'

const db = prisma as any
const key = (name: string) => name.trim().toLowerCase().replace(/\s+/g, ' ')

/** GET: whether the site reads the team from the database yet, and who from the built-in list is missing. */
export async function GET() {
  if (!db) return NextResponse.json({ error: 'Service unavailable.' }, { status: 503 })
  if (!(await isAuthenticated())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  try {
    const [setting, rows] = await Promise.all([
      db.cmsSetting.findUnique({ where: { key: 'team_initialized' } }),
      db.teamMember.findMany({ select: { name: true } }),
    ])
    const have = new Set(rows.map((m: { name: string }) => key(m.name)))
    return NextResponse.json({
      usingDatabase: setting?.value === 'true',
      builtInCount: members.length,
      missing: members.filter((m) => !have.has(key(m.name))).map((m) => m.name),
    })
  } catch {
    return NextResponse.json({ error: 'Could not check the team.' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  if (!db) return NextResponse.json({ error: 'Service unavailable.' }, { status: 503 })
  if (!verifyCsrf(request)) return NextResponse.json({ error: 'Forbidden.' }, { status: 403 })
  if (!(await isAuthenticated())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const existing: { name: string; sortOrder: number }[] = await db.teamMember.findMany({ select: { name: true, sortOrder: true } })
    const have = new Set(existing.map((m) => key(m.name)))
    const ordered = [
      ...LEAD_IDS.map((id) => members.find((m) => m.id === id)).filter(Boolean),
      ...members.filter((m) => !LEAD_IDS.includes(m.id)),
    ] as typeof members
    const start = Math.max(0, ...existing.map((m) => m.sortOrder)) + 1
    const toAdd = ordered.filter((m) => !have.has(key(m.name)))

    await db.$transaction([
      ...toAdd.map((m) =>
        db.teamMember.create({
          data: {
            name: m.name,
            role: m.role,
            department: m.department,
            profileTag: m.profileTag ?? '',
            imageUrl: m.imageUrl,
            bio: m.bio,
            expertise: m.expertise.join('\n'),
            sortOrder: start + ordered.indexOf(m),
            featured: LEAD_IDS.includes(m.id),
            active: true,
          },
        }),
      ),
      db.cmsSetting.upsert({
        where: { key: 'team_initialized' },
        update: { value: 'true' },
        create: { key: 'team_initialized', value: 'true' },
      }),
    ])

    refreshSite(CMS_TAGS.team)
    return NextResponse.json({ added: toAdd.length, skipped: members.length - toAdd.length })
  } catch {
    return NextResponse.json({ error: 'Could not import the team.' }, { status: 500 })
  }
}
