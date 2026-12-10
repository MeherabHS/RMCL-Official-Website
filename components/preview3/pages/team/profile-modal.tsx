'use client'

import { createContext, useCallback, useContext, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'
import { AnimatePresence, motion } from 'motion/react'
import { CheckCircle2, User, X } from 'lucide-react'
import type { TeamMember } from '@/lib/team-data'
import { RmclGlobe } from '@/components/preview3/globe'

/*
 * The live site's team profile modal (app/team/team-client.tsx, MemberModal), reproduced 1:1 in
 * look and motion. Added without changing the look: dialog semantics, Escape to close, focus moved
 * into the dialog and back to the card that opened it, and the page held still behind it.
 */

const MODAL_ACCENT = '#38BDF8'
const MODAL_ACCENT_BG_SOFT = 'rgba(56, 189, 248, 0.1)'
const MODAL_ACCENT_BORDER_SOFT = 'rgba(56, 189, 248, 0.25)'
const memberRoleClass = 'text-[#38BDF8]'

const Ctx = createContext<(m: TeamMember) => void>(() => {})

/** Wrap the team page; renders the modal once for every card inside. */
export function ProfileModalRoot({ children }: { children: ReactNode }) {
  const [member, setMember] = useState<TeamMember | null>(null)
  const opener = useRef<HTMLElement | null>(null)
  // true only in the browser after hydration, so the portal never renders on the server
  const isClient = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  )

  const open = useCallback((m: TeamMember) => {
    opener.current = document.activeElement as HTMLElement | null
    setMember(m)
  }, [])
  const close = useCallback(() => setMember(null), [])

  return (
    <Ctx.Provider value={open}>
      {children}
      {/* Portalled to <body> so it inherits the site font (Inter) exactly like the live modal */}
      {isClient &&
        createPortal(
          <AnimatePresence onExitComplete={() => opener.current?.focus()}>
            {member && <MemberModal member={member} onClose={close} />}
          </AnimatePresence>,
          document.body
        )}
    </Ctx.Provider>
  )
}

/**
 * Invisible button stretched over a card (the card must be `relative`), so the whole card opens
 * the profile, as on the live site, while headings stay outside the button.
 */
export function ProfileTrigger({ member, className = '' }: { member: TeamMember; className?: string }) {
  const open = useContext(Ctx)
  return (
    <button
      type="button"
      onClick={() => open(member)}
      aria-haspopup="dialog"
      aria-label={`View profile of ${member.name}`}
      className={`absolute inset-0 z-10 cursor-pointer rounded-[inherit] focus-visible:outline-offset-4 ${className}`}
    />
  )
}

function MemberModal({ member, onClose }: { member: TeamMember; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const titleId = `profile-${member.id}`

  useEffect(() => {
    closeRef.current?.focus()
    const root = document.documentElement
    const prev = root.style.overflow
    root.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab' && panelRef.current) {
        const f = panelRef.current.querySelectorAll<HTMLElement>('button, [href], [tabindex]:not([tabindex="-1"])')
        const first = f[0]
        const last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      root.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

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
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        initial={{ opacity: 0, y: 28, scale: 0.95, filter: 'blur(8px)' }}
        animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
        exit={{ opacity: 0, y: 20, scale: 0.97, filter: 'blur(4px)' }}
        transition={{ type: 'spring', bounce: 0.25, duration: 0.65 }}
        className="relative w-full max-w-2xl overflow-hidden rounded-2xl"
        style={{ background: '#111e30', border: '1px solid rgba(255,255,255,0.09)' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* RMCL globe, faint brand blue in the corner; the header and body below are positioned above it */}
        <RmclGlobe tone="dark" className="absolute -bottom-[10%] right-[2%] h-[78%] max-h-[420px] w-auto opacity-[0.16]" />
        <div className="relative flex items-start gap-5 p-6 pb-5" style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
          {member.imageUrl ? (
            <div className="relative h-[60px] w-[60px] flex-shrink-0 overflow-hidden rounded-xl bg-white">
              <Image src={member.imageUrl} alt={member.name} fill sizes="120px" quality={90} className="object-cover object-top" />
            </div>
          ) : (
            <div
              className="flex h-[60px] w-[60px] flex-shrink-0 items-center justify-center rounded-xl"
              style={{ background: MODAL_ACCENT_BG_SOFT, border: `1px solid ${MODAL_ACCENT_BORDER_SOFT}` }}
            >
              <User className="h-7 w-7" style={{ color: MODAL_ACCENT }} />
            </div>
          )}

          <div className="min-w-0 flex-1">
            <h3 id={titleId} className="text-[18px] font-bold leading-tight text-white">
              {member.name}
            </h3>
            <p className={`mt-0.5 text-[14px] ${memberRoleClass}`}>{member.role}</p>
            <span
              className="mt-2 inline-block rounded-full px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.15em]"
              style={{ color: 'rgba(255,255,255,0.35)', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
            >
              {member.profileTag ?? member.department}
            </span>
          </div>

          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close profile"
            className="rounded-lg p-1.5 text-white/30 transition-colors hover:bg-white/[0.06] hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="relative max-h-[60vh] overflow-y-auto p-6" tabIndex={0} aria-label={`About ${member.name}`}>
          <p className="text-[14px] leading-[1.75]" style={{ color: 'rgba(255,255,255,0.58)' }}>
            {member.bio}
          </p>

          {member.expertise.length > 0 && (
            <>
              <div className="my-5 h-px" style={{ background: 'rgba(255,255,255,0.06)' }} />
              <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em]" style={{ color: MODAL_ACCENT }}>
                Core Expertise
              </p>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {member.expertise.map((item) => (
                  <div key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0" style={{ color: MODAL_ACCENT }} />
                    <span className="text-[13px] leading-snug" style={{ color: 'rgba(255,255,255,0.58)' }}>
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
