/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { isAuthenticated } from '@/lib/auth'
import { revalidatePath } from 'next/cache'
import { refreshSite } from '@/lib/cms-revalidate'
import { CMS_TAGS } from '@/lib/cms-data'
import { updateTeamMemberSchema } from '@/lib/validations'
import { verifyCsrf } from '@/lib/security'

export const dynamic = 'force-dynamic'

const db = prisma as any

function bustTeamCache() {
  refreshSite(CMS_TAGS.team)
}

// PUT — update team member
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!db) return NextResponse.json({ error: 'Service unavailable.' }, { status: 503 })
  if (!verifyCsrf(request)) return NextResponse.json({ error: 'Forbidden.' }, { status: 403 })
  const authed = await isAuthenticated()
  if (!authed) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const { id } = await params
    const body = await request.json()

    const parsed = updateTeamMemberSchema.safeParse(body)
    if (!parsed.success) {
      const firstError = parsed.error.issues[0]?.message || 'Invalid input.'
      return NextResponse.json({ error: firstError }, { status: 400 })
    }

    const existing = await db.teamMember.findUnique({ where: { id } })
    if (!existing) return NextResponse.json({ error: 'Team member not found.' }, { status: 404 })

    const member = await db.teamMember.update({
      where: { id },
      data: parsed.data,
    })

    bustTeamCache()
    return NextResponse.json(member)
  } catch {
    return NextResponse.json({ error: 'Failed to update team member.' }, { status: 500 })
  }
}

// DELETE — remove team member
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!db) return NextResponse.json({ error: 'Service unavailable.' }, { status: 503 })
  if (!verifyCsrf(request)) return NextResponse.json({ error: 'Forbidden.' }, { status: 403 })
  const authed = await isAuthenticated()
  if (!authed) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const { id } = await params
    const existing = await db.teamMember.findUnique({ where: { id } })
    if (!existing) return NextResponse.json({ error: 'Team member not found.' }, { status: 404 })

    await db.teamMember.delete({ where: { id } })
    bustTeamCache()
    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: 'Failed to delete team member.' }, { status: 500 })
  }
}
