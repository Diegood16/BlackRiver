import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronDown, Menu, X } from 'lucide-react'
import BrandLogo from './BrandLogo'
import { NAV_ITEMS } from '../data/siteContent'

export default function Navbar({
  onNavigate,
  ready = true,
  navItems = NAV_ITEMS,
  lang = 'ES',
  onChangeLang,
}) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileAccordion, setMobileAccordion] = useState(null)
  const closeTimeoutRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 40)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current)
    }
  }, [])

  const handleMouseEnter = (id) => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current)
    setOpenDropdown(id)
  }

  const handleMouseLeave = () => {
    closeTimeoutRef.current = window.setTimeout(() => {
      setOpenDropdown(null)
    }, 160)
  }

  const handleLinkClick = (e, target) => {
    e.preventDefault()
    setOpenDropdown(null)
    setMobileOpen(false)
    setMobileAccordion(null)
    if (onNavigate) {
      onNavigate(target)
    } else {
      document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className="fixed top-4 md:top-6 inset-x-0 z-50 px-4 sm:px-6 pointer-events-none">
      <div className="mx-auto max-w-[1320px] flex flex-col items-center">
        <motion.nav
          aria-label="Navegación principal"
          initial={shouldReduceMotion ? false : { opacity: 0, y: -14 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: -14 }}
          transition={{ duration: 0.65, delay: shouldReduceMotion ? 0 : 0.08, ease: [0.22, 1, 0.36, 1] }}
          className={`pointer-events-auto w-full flex items-center justify-between rounded-full border transition-all duration-500 ease-out backdrop-blur-xl ${
            isScrolled
              ? 'py-2.5 px-5 md:px-7 bg-[#0A0A0A]/88 border-white/20 shadow-[0_18px_45px_rgba(0,0,0,0.42)]'
              : 'py-3 px-5 md:px-8 bg-[#0A0A0A]/62 border-white/15 shadow-[0_10px_35px_rgba(0,0,0,0.28)]'
          }`}
        >
          {/* Left: Original BlackRiver Logo */}
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, '#hero')}
            aria-label="BlackRiver Inicio"
            className="shrink-0 flex items-center"
          >
            <BrandLogo
              className={`w-auto transition-all duration-500 ${
                isScrolled ? 'h-5 md:h-[22px]' : 'h-[22px] md:h-6'
              }`}
            />
          </a>

          {/* Desktop Center: Navigation links with dropdowns */}
          <ul className="hidden lg:flex items-center gap-7 xl:gap-9">
            {navItems.map((item) => {
              const hasChildren = Boolean(item.children?.length)
              const isOpen = openDropdown === item.id

              if (!hasChildren) {
                return (
                  <li key={item.id}>
                    <a
                      href={item.target}
                      onClick={(e) => handleLinkClick(e, item.target)}
                      className="text-[13px] font-medium tracking-[0.02em] text-white/85 hover:text-white transition-colors duration-200"
                    >
                      {item.label}
                    </a>
                  </li>
                )
              }

              return (
                <li
                  key={item.id}
                  className="relative"
                  onMouseEnter={() => handleMouseEnter(item.id)}
                  onMouseLeave={handleMouseLeave}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenDropdown((prev) => (prev === item.id ? null : item.id))}
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium tracking-[0.02em] text-white/85 hover:text-white transition-colors duration-200 py-1"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      size={14}
                      strokeWidth={1.7}
                      className={`text-white/60 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-white' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
                        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute left-1/2 -translate-x-1/2 top-full pt-4 min-w-[230px]"
                      >
                        <div className="rounded-[18px] bg-[#0A0A0A]/94 backdrop-blur-2xl border border-white/15 p-2 shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
                          {item.children.map((sub) => (
                            <a
                              key={sub.label}
                              href={sub.target}
                              onClick={(e) => handleLinkClick(e, sub.target)}
                              className="block rounded-[12px] px-4 py-2.5 text-center text-xs font-medium tracking-[0.03em] text-white/80 hover:text-white hover:bg-white/10 transition-colors"
                            >
                              {sub.label}
                            </a>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              )
            })}
          </ul>

          {/* Mobile Center: Hamburger toggle (matches reference centered mobile toggle) */}
          <button
            type="button"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden w-9 h-9 rounded-full flex items-center justify-center text-white/85 hover:text-white hover:bg-white/10 transition-colors"
          >
            {mobileOpen ? <X size={18} strokeWidth={1.6} /> : <Menu size={18} strokeWidth={1.6} />}
          </button>

          {/* Right: Monochrome ES / EN selector */}
          <div className="flex items-center gap-2.5" role="group" aria-label="Selector de idioma">
            {['ES', 'EN'].map((code) => {
              const active = lang === code
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => onChangeLang?.(code)}
                  aria-pressed={active}
                  className={`text-[11px] font-semibold tracking-[0.14em] pb-0.5 border-b transition-colors duration-200 ${
                    active
                      ? 'text-white border-white'
                      : 'text-white/45 border-transparent hover:text-white/80'
                  }`}
                >
                  {code}
                </button>
              )
            })}
          </div>
        </motion.nav>

        {/* Mobile white rounded card drawer (matches gsicapital.cl mobile drawer) */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto lg:hidden mt-3 w-full rounded-[22px] bg-white text-[#0A0A0A] border border-[#E5E5E5] p-5 shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
            >
              <ul className="flex flex-col divide-y divide-[#E5E5E5]">
                {navItems.map((item) => {
                  const hasChildren = Boolean(item.children?.length)
                  const expanded = mobileAccordion === item.id

                  if (!hasChildren) {
                    return (
                      <li key={item.id}>
                        <a
                          href={item.target}
                          onClick={(e) => handleLinkClick(e, item.target)}
                          className="block py-3.5 text-sm font-semibold tracking-[-0.01em] text-[#0A0A0A]"
                        >
                          {item.label}
                        </a>
                      </li>
                    )
                  }

                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        aria-expanded={expanded}
                        onClick={() => setMobileAccordion((prev) => (prev === item.id ? null : item.id))}
                        className="w-full py-3.5 flex items-center justify-between text-sm font-semibold tracking-[-0.01em] text-[#0A0A0A]"
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          size={16}
                          strokeWidth={1.75}
                          className={`text-[#525252] transition-transform duration-300 ${
                            expanded ? 'rotate-180 text-[#0A0A0A]' : ''
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {expanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.22 }}
                            className="overflow-hidden"
                          >
                            <div className="pb-3 pl-3 flex flex-col gap-2">
                              {item.children.map((sub) => (
                                <a
                                  key={sub.label}
                                  href={sub.target}
                                  onClick={(e) => handleLinkClick(e, sub.target)}
                                  className="py-1.5 text-xs font-medium text-[#525252] hover:text-[#0A0A0A]"
                                >
                                  {sub.label}
                                </a>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </li>
                  )
                })}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
