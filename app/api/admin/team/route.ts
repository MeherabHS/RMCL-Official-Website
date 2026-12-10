/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { isAuthenticated } from '@/lib/auth'
import { revalidatePath } from 'next/cache'
import { refreshSite } from '@/lib/cms-revalidate'
import { CMS_TAGS } from '@/lib/cms-data'
import { createTeamMemberSchema } from '@/lib/validations'
import { verifyCsrf } from '@/lib/security'

export const dynamic = 'force-dynamic'

const db = prisma as any

function bustTeamCache() {
  refreshSite(CMS_TAGS.team)
}

// GET — admin gets all (active + inactive), public gets active only
export async function GET(request: NextRequest) {
  if (!db) return NextResponse.json({ error: 'Service unavailable.' }, { status: 503 })
  try {
    const isAdmin = await isAuthenticated()
    const members = await db.teamMember.findMany({
      where: isAdmin ? undefined : { active: true },
      orderBy: { sortOrder: 'asc' },
    })
    return NextResponse.json(members)
  } catch {
    return NextResponse.json({ error: 'Failed to fetch team members.' }, { status: 500 })
  }
}

// POST — create new team member
export async function POST(request: NextRequest) {
  if (!db) return NextResponse.json({ error: 'Service unavailable.' }, { status: 503 })
  if (!verifyCsrf(request)) return NextResponse.json({ error: 'Forbidden.' }, { status: 403 })
  const authed = await isAuthenticated()
  if (!authed) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const body = await request.json()
    const parsed = createTeamMemberSchema.safeParse(body)
    if (!parsed.success) {
      const firstError = parsed.error.issues[0]?.message || 'Invalid input.'
      return NextResponse.json({ error: firstError }, { status: 400 })
    }

    const data = parsed.data

    // Auto-assign sortOrder if not provided
    if (!data.sortOrder) {
      const agg = await db.teamMember.aggregate({ _max: { sortOrder: true } })
      data.sortOrder = (agg._max.sortOrder ?? 0) + 1
    }

    const member = await db.teamMember.create({ data })
    bustTeamCache()
    return NextResponse.json(member, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Failed to create team member.' }, { status: 500 })
  }
}
