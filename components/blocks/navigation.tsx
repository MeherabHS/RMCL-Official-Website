'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, ChevronRight, Menu, X } from 'lucide-react'

// ── Navigation data ──────────────────────────────────────────────────────────

type NavLinkItem = {
  label: string
  href: string
}

type ServiceLinkItem = {
  label: string
  href: string
}

const getNavLinks = (isHome: boolean): NavLinkItem[] => [
  { label: 'Home', href: '/' },
  { label: 'Services', href: isHome ? '#services' : '/#services' },
  { label: 'Team', href: '/team' },
  { label: 'About', href: isHome ? '#about' : '/#about' },
  { label: 'Insights', href: isHome ? '#insights' : '/#insights' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'Contact', href: '/contact' },
]

const coreServices: ServiceLinkItem[] = [
  { label: 'Research', href: '/services/research' },
  { label: 'Monitoring & Evaluation', href: '/services/monitoring-evaluation' },
  { label: 'Public Health & Epidemiology', href: '/services/public-health' },
  { label: 'Data Analytics & Reporting', href: '/services/data-analytics-reporting' },
  {
    label: 'Policy & Strategic Advisory',
    href: '/services/policy-development-strategic-advisory',
  },
  {
    label: 'Technical Assistance & Project Management',
    href: '/services/technical-assistance-project-management',
  },
  {
    label: 'Training & Capacity Development',
    href: '/services/training-capacity-development',
  },
  {
    label: 'Digital Transformation & ICT',
    href: '/services/digital-transformation-ict-solutions',
  },
  {
    label: 'Agriculture & Rural Transformation',
    href: '/services/agriculture-rural-transformation',
  },
]

const specializedServices: ServiceLinkItem[] = [
  {
    label: 'Baseline, Midline & Endline Assessments',
    href: '/service-lines/baseline-assessments',
  },
  {
    label: 'Survey & Data Collection',
    href: '/service-lines/survey-data-collection',
  },
  {
    label: 'Feasibility Studies & Market Assessments',
    href: '/service-lines/feasibility-market-assessments',
  },
  {
    label: 'Third-Party Monitoring',
    href: '/service-lines/third-party-monitoring',
  },
]

const isRouteLink = (href: string): boolean =>
  href.startsWith('/') && !href.startsWith('/#')

type HomeSection = 'services' | 'about' | 'insights'

function isNavLinkActive(
  link: NavLinkItem,
  pathname: string,
  homeSection: HomeSection | null
): boolean {
  const h = link.href

  if (h === '/') {
    return pathname === '/' && homeSection === null
  }

  if (h === '/team') {
    return pathname === '/team'
  }

  if (h === '/case-studies') {
    return pathname.startsWith('/case-studies')
  }

  if (h === '/contact') {
    return pathname === '/contact'
  }

  if (h.includes('#services')) {
    return (
      pathname.startsWith('/services') ||
      pathname.startsWith('/service-lines') ||
      (pathname === '/' && homeSection === 'services')
    )
  }

  if (h.includes('#insights')) {
    return (
      pathname.startsWith('/insights') ||
      (pathname === '/' && homeSection === 'insights')
    )
  }

  if (h.includes('#about')) {
    return pathname === '/' && homeSection === 'about'
  }

  return false
}

const glassPillClass =
  'bg-[#07111f]/45 backdrop-blur-2xl ' +
  'border border-white/20 ' +
  'shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_18px_45px_rgba(0,0,0,0.25)] ' +
  'ring-1 ring-white/10'

const mobilePanelClass =
  'mt-2 rounded-2xl px-4 pt-3 pb-4 bg-[#07111f]/45 backdrop-blur-2xl ' +
  'border border-white/20 ' +
  'shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_18px_45px_rgba(0,0,0,0.25)] ' +
  'ring-1 ring-white/10'

const ctaHoverShadow =
  '0 12px 32px rgba(56,189,248,0.32), 0 8px 24px rgba(0,0,0,0.22), inset 0 1px 0 rgba(255,255,255,0.2)'

// ── Component ────────────────────────────────────────────────────────────────

export default function Navigation() {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const navLinks = getNavLinks(isHome)

  const [homeSection, setHomeSection] =
    useState<HomeSection | null>(null)

  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [desktopServicesOpen, setDesktopServicesOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)

  // ── Homepage active-section tracking ──────────────────────────────────────
  // Uses a stable point in the viewport rather than IntersectionObserver.
  // This restores the active blue underline while scrolling through
  // Services → About → Insights.

  useEffect(() => {
    if (pathname !== '/') {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setHomeSection(null)
      return
    }

    const ids: HomeSection[] = ['services', 'about', 'insights']

    const updateActiveSection = (): void => {
      const viewportPoint = window.innerHeight * 0.38

      let activeSection: HomeSection | null = null

      for (const id of ids) {
        const element = document.getElementById(id)

        if (!element) continue

        const rect = element.getBoundingClientRect()

        if (
          rect.top <= viewportPoint &&
          rect.bottom >= viewportPoint
        ) {
          activeSection = id
          break
        }
      }

      setHomeSection(activeSection)
    }

    updateActiveSection()

    window.addEventListener('scroll', updateActiveSection, {
      passive: true,
    })

    window.addEventListener('resize', updateActiveSection)
    window.addEventListener('hashchange', updateActiveSection)

    return () => {
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
      window.removeEventListener('hashchange', updateActiveSection)
    }
  }, [pathname])

  // ── Navbar compact state ──────────────────────────────────────────────────

  useEffect(() => {
    const onScroll = (): void =>
      setIsScrolled(window.scrollY > 50)

    queueMicrotask(onScroll)

    window.addEventListener('scroll', onScroll, {
      passive: true,
    })

    return () =>
      window.removeEventListener('scroll', onScroll)
  }, [])

  // ── Close menus on navigation ─────────────────────────────────────────────

  useEffect(() => {
    setDesktopServicesOpen(false)
    setMobileServicesOpen(false)
    setMobileMenuOpen(false)
  }, [pathname])

  const linkActive = 'text-[#38BDF8]'
  const linkInactive = 'text-white/80 hover:text-[#38BDF8]'
  const underlineBg = 'rgba(56,189,248,0.45)'

  const homeNavWidthClass =
    'w-full px-6 sm:px-10 lg:pl-16 xl:pl-24 lg:pr-10'

  const innerNavWidthClass = isHome
    ? homeNavWidthClass
    : 'mx-auto w-full max-w-7xl px-6'

  const servicesActive =
    pathname.startsWith('/services') ||
    pathname.startsWith('/service-lines') ||
    (pathname === '/' && homeSection === 'services')

  return (
    <div className="pointer-events-none fixed top-5 left-0 right-0 z-50">
      <div className={`${innerNavWidthClass} pointer-events-auto`}>
        <motion.div
          // No opacity: 0 here: the bar and its logo must paint on the first frame, not after the JS loads.
          initial={{ y: -18 }}
          animate={{ y: 0 }}
          transition={{
            duration: 0.48,
            ease: [0.22, 1, 0.36, 1],
            delay: 0.06,
          }}
          className="w-full"
        >
          <motion.div
            animate={{
              paddingTop: isScrolled ? '8px' : '11px',
              paddingBottom: isScrolled ? '8px' : '11px',
            }}
            transition={{
              duration: 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`flex items-center justify-between px-5 rounded-2xl ${glassPillClass}`}
          >
            <Link
              href="/"
              aria-label="RMCL — Home"
              className="shrink-0"
            >
              <div
                className="inline-flex items-center rounded-xl bg-white/95 px-3 py-2
                           shadow-sm border border-white/10"
              >
                {/* 480px copy (11 KB) of the 2345px master: this logo is the mobile LCP element */}
                <motion.img
                  src="/assets/rmcl-logo-480.png"
                  alt="Research and Management Consultants Ltd"
                  width={480}
                  height={152}
                  fetchPriority="high"
                  decoding="async"
                  animate={{
                    height: isScrolled ? '32px' : '38px',
                  }}
                  transition={{
                    duration: 0.3,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="w-auto object-contain"
                />
              </div>
            </Link>

            {/* Desktop navigation */}
            <nav
              className="hidden lg:flex items-center gap-1"
              aria-label="Primary navigation"
            >
              {navLinks.map((link) => {
                const isServices = link.label === 'Services'

                const isActive = isServices
                  ? servicesActive
                  : isNavLinkActive(
                      link,
                      pathname,
                      homeSection
                    )

                const linkClassName = `relative px-4 py-2 text-[13.5px] font-medium
                                      tracking-[0.02em] rounded-lg block
                                      transition-colors duration-200
                                      ${
                                        isActive
                                          ? linkActive
                                          : linkInactive
                                      }`

                if (isServices) {
                  return (
                    <div
                      key={link.label}
                      className="relative"
                      onMouseEnter={() =>
                        setDesktopServicesOpen(true)
                      }
                      onMouseLeave={() =>
                        setDesktopServicesOpen(false)
                      }
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setDesktopServicesOpen(
                            (open) => !open
                          )
                        }
                        className={`${linkClassName} flex items-center gap-1.5`}
                        aria-haspopup="menu"
                        aria-expanded={desktopServicesOpen}
                      >
                        Services

                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            desktopServicesOpen
                              ? 'rotate-180'
                              : ''
                          }`}
                        />

                        <span
                          className={`absolute bottom-1.5 left-4 right-4 h-px rounded-full
                                     origin-left transition-transform duration-250 ease-out
                                     ${
                                       isActive
                                         ? 'scale-x-100'
                                         : 'scale-x-0 group-hover:scale-x-100'
                                     }`}
                          style={{ background: underlineBg }}
                          aria-hidden="true"
                        />
                      </button>

                      <AnimatePresence>
                        {desktopServicesOpen && (
                          <motion.div
                            initial={{
                              opacity: 0,
                              y: -6,
                            }}
                            animate={{
                              opacity: 1,
                              y: 0,
                            }}
                            exit={{
                              opacity: 0,
                              y: -6,
                            }}
                            transition={{
                              duration: 0.16,
                            }}
                            className="absolute left-1/2 top-full z-50 pt-3 -translate-x-1/2"
                          >
                            <div
                              className="w-[680px] rounded-2xl border border-white/20
                                         bg-[#07111f]/95 backdrop-blur-2xl p-5
                                         shadow-[0_24px_60px_rgba(0,0,0,0.38)]
                                         ring-1 ring-white/10"
                            >
                              <div className="grid grid-cols-2 gap-6">
                                <div>
                                  <p
                                    className="text-[10px] font-semibold tracking-[0.18em]
                                               uppercase text-white/40 mb-3"
                                  >
                                    Core Services
                                  </p>

                                  <div className="grid grid-cols-1 gap-1">
                                    {coreServices.map((service) => (
                                      <Link
                                        key={service.href}
                                        href={service.href}
                                        onClick={() =>
                                          setDesktopServicesOpen(false)
                                        }
                                        className="group flex items-center justify-between gap-3
                                                   rounded-lg px-3 py-2 text-[12.5px]
                                                   text-white/75 hover:text-white
                                                   hover:bg-white/[0.07]
                                                   transition-colors"
                                      >
                                        <span>{service.label}</span>

                                        <ChevronRight
                                          className="h-3.5 w-3.5 shrink-0
                                                     opacity-30 group-hover:opacity-70
                                                     group-hover:translate-x-0.5
                                                     transition-all"
                                        />
                                      </Link>
                                    ))}
                                  </div>
                                </div>

                                <div>
                                  <p
                                    className="text-[10px] font-semibold tracking-[0.18em]
                                               uppercase text-[#38BDF8]/80 mb-3"
                                  >
                                    Specialized Service Lines
                                  </p>

                                  <div className="space-y-1">
                                    {specializedServices.map((service) => (
                                      <Link
                                        key={service.href}
                                        href={service.href}
                                        onClick={() =>
                                          setDesktopServicesOpen(false)
                                        }
                                        className="group flex items-center justify-between gap-3
                                                   rounded-lg px-3 py-2.5 text-[12.5px]
                                                   text-white/75 hover:text-white
                                                   hover:bg-white/[0.07]
                                                   transition-colors"
                                      >
                                        <span>{service.label}</span>

                                        <ChevronRight
                                          className="h-3.5 w-3.5 shrink-0
                                                     text-[#38BDF8]/50
                                                     group-hover:text-[#38BDF8]
                                                     group-hover:translate-x-0.5
                                                     transition-all"
                                        />
                                      </Link>
                                    ))}
                                  </div>

                                  <div className="mt-4 border-t border-white/10 pt-4">
                                    <a
                                      href={
                                        isHome
                                          ? '#services'
                                          : '/#services'
                                      }
                                      onClick={() =>
                                        setDesktopServicesOpen(false)
                                      }
                                      className="text-[12px] font-medium text-[#38BDF8]
                                                 hover:text-white transition-colors"
                                    >
                                      View homepage service overview →
                                    </a>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  )
                }

                return (
                  <div
                    key={link.label}
                    className="relative group"
                  >
                    {isRouteLink(link.href) ? (
                      <Link
                        href={link.href}
                        prefetch={
                          link.href === '/team'
                            ? false
                            : undefined
                        }
                        className={linkClassName}
                      >
                        {link.label}

                        <span
                          className={`absolute bottom-1.5 left-4 right-4 h-px rounded-full
                                     origin-left transition-transform duration-250 ease-out
                                     ${
                                       isActive
                                         ? 'scale-x-100'
                                         : 'scale-x-0 group-hover:scale-x-100'
                                     }`}
                          style={{ background: underlineBg }}
                          aria-hidden="true"
                        />
                      </Link>
                    ) : (
                      <a
                        href={link.href}
                        className={linkClassName}
                      >
                        {link.label}

                        <span
                          className={`absolute bottom-1.5 left-4 right-4 h-px rounded-full
                                     origin-left transition-transform duration-250 ease-out
                                     ${
                                       isActive
                                         ? 'scale-x-100'
                                         : 'scale-x-0 group-hover:scale-x-100'
                                     }`}
                          style={{ background: underlineBg }}
                          aria-hidden="true"
                        />
                      </a>
                    )}
                  </div>
                )
              })}
            </nav>

            <div className="flex items-center gap-3 shrink-0">
              <motion.a
                href="/contact"
                whileHover={{
                  scale: 1.02,
                  boxShadow: ctaHoverShadow,
                }}
                whileTap={{
                  scale: 0.97,
                }}
                className="hidden lg:block px-6 py-2.5 rounded-2xl text-[13px] font-semibold tracking-wide
                           text-white transition-shadow duration-200
                           bg-gradient-to-r from-[#38BDF8] to-[#1E90FF]
                           shadow-[0_6px_20px_rgba(30,144,255,0.35),inset_0_1px_0_rgba(255,255,255,0.25)]"
              >
                Commence Consultation
              </motion.a>

              <motion.button
                type="button"
                onClick={() =>
                  setMobileMenuOpen((open) => !open)
                }
                whileTap={{
                  scale: 0.92,
                }}
                className="lg:hidden p-2 transition-colors rounded-lg
                           text-white/85 hover:text-[#38BDF8]"
                style={{
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.12)',
                }}
                aria-label={
                  mobileMenuOpen
                    ? 'Close menu'
                    : 'Open menu'
                }
                aria-expanded={mobileMenuOpen}
              >
                <AnimatePresence
                  mode="wait"
                  initial={false}
                >
                  {mobileMenuOpen ? (
                    <motion.span
                      key="close"
                      initial={{
                        rotate: -45,
                        opacity: 0,
                      }}
                      animate={{
                        rotate: 0,
                        opacity: 1,
                      }}
                      exit={{
                        rotate: 45,
                        opacity: 0,
                      }}
                      transition={{
                        duration: 0.15,
                      }}
                      className="block"
                    >
                      <X className="h-5 w-5" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="menu"
                      initial={{
                        rotate: 45,
                        opacity: 0,
                      }}
                      animate={{
                        rotate: 0,
                        opacity: 1,
                      }}
                      exit={{
                        rotate: -45,
                        opacity: 0,
                      }}
                      transition={{
                        duration: 0.15,
                      }}
                      className="block"
                    >
                      <Menu className="h-5 w-5" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </motion.div>

          {/* Mobile menu */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{
                  opacity: 0,
                  y: -8,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  y: -8,
                }}
                transition={{
                  duration: 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={mobilePanelClass}
                role="menu"
              >
                {navLinks.map((link, i) => {
                  const isServices =
                    link.label === 'Services'

                  const isActive = isServices
                    ? servicesActive
                    : isNavLinkActive(
                        link,
                        pathname,
                        homeSection
                      )

                  const mobileItemClass = `flex items-center justify-between w-full py-3.5 text-[14px] font-medium
                                           border-b border-white/[0.08] transition-colors duration-200
                                           ${
                                             isActive
                                               ? 'text-[#38BDF8]'
                                               : 'text-white/80 hover:text-[#38BDF8]'
                                           }`

                  if (isServices) {
                    return (
                      <motion.div
                        key={link.label}
                        initial={{
                          opacity: 0,
                          x: -8,
                        }}
                        animate={{
                          opacity: 1,
                          x: 0,
                        }}
                        transition={{
                          delay: i * 0.04,
                          duration: 0.18,
                        }}
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setMobileServicesOpen(
                              (open) => !open
                            )
                          }
                          className={mobileItemClass}
                          aria-expanded={mobileServicesOpen}
                        >
                          <span>Services</span>

                          <ChevronDown
                            className={`h-4 w-4 opacity-60 transition-transform ${
                              mobileServicesOpen
                                ? 'rotate-180'
                                : ''
                            }`}
                          />
                        </button>

                        <AnimatePresence>
                          {mobileServicesOpen && (
                            <motion.div
                              initial={{
                                opacity: 0,
                                height: 0,
                              }}
                              animate={{
                                opacity: 1,
                                height: 'auto',
                              }}
                              exit={{
                                opacity: 0,
                                height: 0,
                              }}
                              transition={{
                                duration: 0.2,
                              }}
                              className="overflow-hidden border-b border-white/[0.08]"
                            >
                              <div className="py-3 pl-3">
                                <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-white/35 mb-2">
                                  Core Services
                                </p>

                                <div className="space-y-1">
                                  {coreServices.map((service) => (
                                    <Link
                                      key={service.href}
                                      href={service.href}
                                      onClick={() => {
                                        setMobileMenuOpen(false)
                                        setMobileServicesOpen(false)
                                      }}
                                      className="flex items-center justify-between gap-3
                                                 py-2 pr-1 text-[13px]
                                                 text-white/70 hover:text-[#38BDF8]"
                                    >
                                      {service.label}

                                      <ChevronRight className="h-3.5 w-3.5 opacity-35 shrink-0" />
                                    </Link>
                                  ))}
                                </div>

                                <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#38BDF8]/70 mt-4 mb-2">
                                  Specialized Service Lines
                                </p>

                                <div className="space-y-1">
                                  {specializedServices.map((service) => (
                                    <Link
                                      key={service.href}
                                      href={service.href}
                                      onClick={() => {
                                        setMobileMenuOpen(false)
                                        setMobileServicesOpen(false)
                                      }}
                                      className="flex items-center justify-between gap-3
                                                 py-2 pr-1 text-[13px]
                                                 text-white/70 hover:text-[#38BDF8]"
                                    >
                                      {service.label}

                                      <ChevronRight className="h-3.5 w-3.5 opacity-35 shrink-0" />
                                    </Link>
                                  ))}
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    )
                  }

                  return isRouteLink(link.href) ? (
                    <motion.div
                      key={link.label}
                      initial={{
                        opacity: 0,
                        x: -8,
                      }}
                      animate={{
                        opacity: 1,
                        x: 0,
                      }}
                      transition={{
                        delay: i * 0.04,
                        duration: 0.18,
                      }}
                    >
                      <Link
                        href={link.href}
                        prefetch={
                          link.href === '/team'
                            ? false
                            : undefined
                        }
                        onClick={() =>
                          setMobileMenuOpen(false)
                        }
                        role="menuitem"
                        className={mobileItemClass}
                      >
                        {link.label}

                        <ChevronRight
                          className="h-4 w-4 opacity-40"
                          aria-hidden="true"
                        />
                      </Link>
                    </motion.div>
                  ) : (
                    <motion.div
                      key={link.label}
                      initial={{
                        opacity: 0,
                        x: -8,
                      }}
                      animate={{
                        opacity: 1,
                        x: 0,
                      }}
                      transition={{
                        delay: i * 0.04,
                        duration: 0.18,
                      }}
                    >
                      <a
                        href={link.href}
                        onClick={() =>
                          setMobileMenuOpen(false)
                        }
                        role="menuitem"
                        className={mobileItemClass}
                      >
                        {link.label}

                        <ChevronRight
                          className="h-4 w-4 opacity-40"
                          aria-hidden="true"
                        />
                      </a>
                    </motion.div>
                  )
                })}

                <motion.a
                  href="/contact"
                  onClick={() =>
                    setMobileMenuOpen(false)
                  }
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{
                    delay: navLinks.length * 0.04,
                  }}
                  className="mt-3 block w-full py-3 rounded-2xl text-center text-[14px] font-semibold
                             text-white transition-shadow duration-200
                             bg-gradient-to-r from-[#38BDF8] to-[#1E90FF]
                             shadow-[0_6px_20px_rgba(30,144,255,0.35),inset_0_1px_0_rgba(255,255,255,0.25)]"
                >
                  Commence Consultation
                </motion.a>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  )
}