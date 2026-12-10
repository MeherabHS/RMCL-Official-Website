'use client'

import { useState } from 'react'
import Image from 'next/image'
import type { TeamMember } from '@/lib/team-data'
import { motion, AnimatePresence } from 'framer-motion'
import { User, ChevronRight, X, CheckCircle2, ArrowRight } from 'lucide-react'

type UIMember = TeamMember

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

export function MemberCard({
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

export function MemberModal({ member, onClose }: { member: UIMember; onClose: () => void }) {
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

export default function TeamPageClient({ members }: { members: TeamMember[] }) {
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