import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import BrandLogo from './BrandLogo'
import MagneticButton from './MagneticButton'

const NAV_LINKS = [
  { label: 'Propiedades', target: '#propiedades' },
  { label: 'Servicios', target: '#servicios' },
  { label: 'Nosotros', target: '#nosotros' },
  { label: 'Contacto', target: '#contacto' },
]

export default function Navbar({ onNavigate }) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 40)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLinkClick = (e, target) => {
    e.preventDefault()
    setMobileOpen(false)
    if (onNavigate) {
      onNavigate(target)
    } else {
      document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className="fixed top-4 md:top-6 inset-x-0 z-50 px-4 pointer-events-none">
      <div className="mx-auto flex flex-col items-center">
        <motion.nav
          aria-label="Navegación principal"
          initial={shouldReduceMotion ? false : { opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className={`pointer-events-auto w-full flex items-center justify-between rounded-full border transition-all duration-500 ease-out backdrop-blur-xl ${
            isScrolled
              ? 'max-w-[820px] py-2.5 pl-5 pr-2.5 bg-[#0A0A0A]/90 border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.45)]'
              : 'max-w-[960px] py-3.5 pl-6 pr-3 bg-[#0A0A0A]/72 border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.3)]'
          }`}
        >
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, '#hero')}
            aria-label="BlackRiver Inicio"
            className="shrink-0 flex items-center"
          >
            <BrandLogo
              className={`w-auto transition-all duration-500 ${
                isScrolled ? 'h-5 md:h-[22px]' : 'h-6 md:h-[26px]'
              }`}
            />
          </a>

          <ul className="hidden md:flex items-center gap-7 lg:gap-8">
            {NAV_LINKS.map((item) => (
              <li key={item.target}>
                <a
                  href={item.target}
                  onClick={(e) => handleLinkClick(e, item.target)}
                  className="text-xs font-medium uppercase tracking-[0.14em] text-white/75 hover:text-white transition-colors duration-200"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden md:flex items-center">
            <MagneticButton
              as="a"
              href="#contacto"
              onClick={(e) => handleLinkClick(e, '#contacto')}
              variant="light"
              strength={0.22}
              className={`text-xs transition-all duration-500 ${
                isScrolled ? 'px-4 py-2' : 'px-5 py-2.5'
              }`}
            >
              Agendar visita
            </MagneticButton>
          </div>

          <button
            type="button"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-[#0A0A0A] transition-colors"
          >
            {mobileOpen ? <X size={16} strokeWidth={1.6} /> : <Menu size={16} strokeWidth={1.6} />}
          </button>
        </motion.nav>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto md:hidden mt-3 w-full max-w-[960px] rounded-[24px] bg-[#0A0A0A]/95 backdrop-blur-2xl border border-white/15 p-6 shadow-2xl"
            >
              <ul className="flex flex-col divide-y divide-white/10">
                {NAV_LINKS.map((item) => (
                  <li key={item.target}>
                    <a
                      href={item.target}
                      onClick={(e) => handleLinkClick(e, item.target)}
                      className="block py-3.5 text-sm font-medium uppercase tracking-[0.16em] text-white/85 hover:text-white"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="pt-5">
                <a
                  href="#contacto"
                  onClick={(e) => handleLinkClick(e, '#contacto')}
                  className="w-full inline-flex items-center justify-center rounded-full bg-white text-[#0A0A0A] py-3 text-xs font-semibold uppercase tracking-[0.14em] hover:bg-white/90 transition-colors"
                >
                  Agendar visita
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
