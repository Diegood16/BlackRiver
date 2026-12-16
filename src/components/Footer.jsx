import { useState } from 'react'
import { ArrowRight, Check, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react'
import BrandLogo from './BrandLogo'

export default function Footer({ onNavigate }) {
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleLink = (e, target) => {
    e.preventDefault()
    if (onNavigate) {
      onNavigate(target)
    } else {
      document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleNewsletter = (e) => {
    e.preventDefault()
    if (!newsletterEmail.trim()) return
    setSubscribed(true)
    setNewsletterEmail('')
  }

  return (
    <footer className="bg-[#0A0A0A] text-white border-t border-white/10 pt-20 pb-12 bg-grain">
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <a
              href="#hero"
              onClick={(e) => handleLink(e, '#hero')}
              aria-label="BlackRiver Inicio"
              className="inline-block"
            >
              <BrandLogo className="h-7 w-auto" />
            </a>
            <p className="mt-5 text-sm font-light text-white/60 leading-relaxed max-w-xs">
              Corretaje boutique, arriendo selectivo y administración patrimonial de propiedades residenciales y corporativas.
            </p>

            <div className="mt-7 flex items-center gap-3">
              <a
                href="#contacto"
                onClick={(e) => handleLink(e, '#contacto')}
                aria-label="Instagram BlackRiver"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:bg-white hover:text-[#0A0A0A] hover:border-white transition-colors duration-300"
              >
                <Instagram size={16} strokeWidth={1.4} />
              </a>
              <a
                href="#contacto"
                onClick={(e) => handleLink(e, '#contacto')}
                aria-label="LinkedIn BlackRiver"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:bg-white hover:text-[#0A0A0A] hover:border-white transition-colors duration-300"
              >
                <Linkedin size={16} strokeWidth={1.4} />
              </a>
              <a
                href="mailto:contacto@blackriver.cl"
                aria-label="Email BlackRiver"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:bg-white hover:text-[#0A0A0A] hover:border-white transition-colors duration-300"
              >
                <Mail size={16} strokeWidth={1.4} />
              </a>
            </div>
          </div>

          {/* Navigation links */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/45 mb-5">
              Navegación
            </h3>
            <ul className="space-y-3 text-sm font-light text-white/75">
              <li>
                <a href="#propiedades" onClick={(e) => handleLink(e, '#propiedades')} className="hover:text-white transition-colors">
                  Propiedades
                </a>
              </li>
              <li>
                <a href="#servicios" onClick={(e) => handleLink(e, '#servicios')} className="hover:text-white transition-colors">
                  Servicios
                </a>
              </li>
              <li>
                <a href="#nosotros" onClick={(e) => handleLink(e, '#nosotros')} className="hover:text-white transition-colors">
                  Por qué BlackRiver
                </a>
              </li>
              <li>
                <a href="#contacto" onClick={(e) => handleLink(e, '#contacto')} className="hover:text-white transition-colors">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          {/* Services links */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/45 mb-5">
              Servicios
            </h3>
            <ul className="space-y-3 text-sm font-light text-white/75">
              <li>
                <a href="#servicios" onClick={(e) => handleLink(e, '#servicios')} className="hover:text-white transition-colors">
                  Compraventa
                </a>
              </li>
              <li>
                <a href="#servicios" onClick={(e) => handleLink(e, '#servicios')} className="hover:text-white transition-colors">
                  Arriendos
                </a>
              </li>
              <li>
                <a href="#servicios" onClick={(e) => handleLink(e, '#servicios')} className="hover:text-white transition-colors">
                  Administración
                </a>
              </li>
              <li>
                <a href="#servicios" onClick={(e) => handleLink(e, '#servicios')} className="hover:text-white transition-colors">
                  Inversión
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="lg:col-span-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/45 mb-5">
              Oficina &amp; Newsletter
            </h3>
            <ul className="space-y-3 text-sm font-light text-white/75 mb-7">
              <li className="flex items-start gap-2.5">
                <MapPin size={15} strokeWidth={1.4} className="mt-1 shrink-0 text-white/45" />
                <span>Av. Apoquindo 4501, Piso 14, Las Condes, Santiago</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={15} strokeWidth={1.4} className="shrink-0 text-white/45" />
                <span>+56 2 2840 9100</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={15} strokeWidth={1.4} className="shrink-0 text-white/45" />
                <span>contacto@blackriver.cl</span>
              </li>
            </ul>

            <form onSubmit={handleNewsletter} className="relative">
              <label htmlFor="footer-newsletter" className="sr-only">
                Suscríbete al informe inmobiliario mensual
              </label>
              <div className="flex items-center rounded-full border border-white/20 bg-white/[0.04] p-1.5 focus-within:border-white transition-colors">
                <input
                  id="footer-newsletter"
                  type="email"
                  required
                  placeholder={subscribed ? 'Suscripción confirmada' : 'Tu correo para informe mensual'}
                  value={newsletterEmail}
                  onChange={(e) => {
                    setSubscribed(false)
                    setNewsletterEmail(e.target.value)
                  }}
                  className="w-full bg-transparent px-4 py-2 text-xs font-normal text-white placeholder:text-white/40 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Suscribirse al newsletter"
                  className="shrink-0 w-9 h-9 rounded-full bg-white text-[#0A0A0A] flex items-center justify-center hover:bg-[#0A0A0A] hover:text-white border border-white transition-colors duration-300"
                >
                  {subscribed ? <Check size={14} strokeWidth={2} /> : <ArrowRight size={14} strokeWidth={1.8} />}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Legal bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-light text-white/45">
          <p>© 2026 BlackRiver Inmobiliaria. Todos los derechos reservados.</p>
          <div className="flex items-center gap-6">
            <a href="#contacto" onClick={(e) => handleLink(e, '#contacto')} className="hover:text-white transition-colors">
              Privacidad
            </a>
            <a href="#contacto" onClick={(e) => handleLink(e, '#contacto')} className="hover:text-white transition-colors">
              Términos
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
