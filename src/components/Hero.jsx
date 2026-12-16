import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Search } from 'lucide-react'
import MagneticButton from './MagneticButton'
import { HERO_IMAGE } from '../data/siteContent'

const HEADLINE_LINES = [
  ['Arquitectura', 'que'],
  ['define', 'tu', 'legado.'],
]

export default function Hero({ onNavigate }) {
  const [operation, setOperation] = useState('Comprar')
  const [propertyType, setPropertyType] = useState('Departamento')
  const [comuna, setComuna] = useState('Vitacura')
  const [priceRange, setPriceRange] = useState('UF 15.000 – 35.000')
  const shouldReduceMotion = useReducedMotion()

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    if (onNavigate) {
      onNavigate('#propiedades')
    } else {
      document.querySelector('#propiedades')?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  let wordCounter = 0

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full bg-[#0A0A0A] text-white flex flex-col justify-between pt-24 pb-7 md:pt-40 md:pb-14 overflow-hidden bg-grain"
    >
      {/* Background architectural photography in strict grayscale */}
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_IMAGE}
          alt="Arquitectura residencial contemporánea en blanco y negro"
          className="h-full w-full object-cover object-center grayscale contrast-[1.14] brightness-[0.52]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/80 via-[#0A0A0A]/45 to-[#0A0A0A]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/80 via-transparent to-[#0A0A0A]/60" />
      </div>

      {/* Main editorial headline */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-10 my-auto pt-2 md:pt-8">
        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-[11px] md:text-xs font-medium uppercase tracking-[0.26em] text-white/70 mb-4 md:mb-8"
        >
          Inmobiliaria Boutique · Santiago de Chile
        </motion.p>

        <h1 className="text-[clamp(2.3rem,6.4vw,5.6rem)] font-extrabold tracking-[-0.04em] leading-[0.98] text-white max-w-5xl">
          {HEADLINE_LINES.map((line, lineIdx) => (
            <span key={lineIdx} className="block">
              {line.map((word) => {
                const idx = wordCounter++
                return (
                  <span
                    key={`${lineIdx}-${word}`}
                    className="inline-block overflow-hidden align-bottom mr-[0.24em] pb-[0.06em]"
                  >
                    <motion.span
                      className="inline-block"
                      initial={shouldReduceMotion ? false : { y: '108%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      transition={{
                        duration: 0.72,
                        delay: shouldReduceMotion ? 0 : 0.12 + idx * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      {word}
                    </motion.span>
                  </span>
                )
              })}
            </span>
          ))}
        </h1>

        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: shouldReduceMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 md:mt-8 max-w-xl text-sm sm:text-base md:text-lg font-light leading-relaxed text-white/75"
        >
          Venta, arriendo y administración patrimonial de propiedades seleccionadas con estándar arquitectónico.
        </motion.p>
      </div>

      {/* Floating glass search bar (visual mockup only) */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: shouldReduceMotion ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-10 mt-6 md:mt-14"
      >
        <form
          onSubmit={handleSearchSubmit}
          aria-label="Buscador visual de propiedades"
          className="rounded-[24px] md:rounded-[28px] bg-white/[0.08] backdrop-blur-2xl border border-white/20 p-3 md:p-4 shadow-[0_24px_70px_rgba(0,0,0,0.55)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-0 items-center">
            {/* Segmented Comprar / Arrendar */}
            <div className="lg:col-span-3 flex items-center p-1 rounded-full bg-white/[0.08] border border-white/15">
              {['Comprar', 'Arrendar'].map((mode) => {
                const active = operation === mode
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setOperation(mode)}
                    className={`flex-1 py-2.5 px-4 rounded-full text-xs font-semibold uppercase tracking-[0.14em] transition-all duration-300 ${
                      active
                        ? 'bg-white text-[#0A0A0A] shadow-sm'
                        : 'text-white/75 hover:text-white'
                    }`}
                  >
                    {mode}
                  </button>
                )
              })}
            </div>

            {/* Type, Comuna, Price fields */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/15">
              <div className="px-4 py-2 lg:py-1">
                <label
                  htmlFor="hero-tipo"
                  className="block text-[10px] font-medium uppercase tracking-[0.2em] text-white/55 mb-0.5 md:mb-1"
                >
                  Tipo
                </label>
                <select
                  id="hero-tipo"
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className="br-select appearance-none w-full bg-transparent text-sm font-medium text-white focus:outline-none cursor-pointer"
                >
                  <option value="Departamento">Departamento</option>
                  <option value="Casa">Casa</option>
                  <option value="Penthouse">Penthouse</option>
                  <option value="Oficina">Oficina</option>
                </select>
              </div>

              <div className="px-4 py-2 lg:py-1">
                <label
                  htmlFor="hero-comuna"
                  className="block text-[10px] font-medium uppercase tracking-[0.2em] text-white/55 mb-0.5 md:mb-1"
                >
                  Comuna
                </label>
                <select
                  id="hero-comuna"
                  value={comuna}
                  onChange={(e) => setComuna(e.target.value)}
                  className="br-select appearance-none w-full bg-transparent text-sm font-medium text-white focus:outline-none cursor-pointer"
                >
                  <option value="Vitacura">Vitacura</option>
                  <option value="Las Condes">Las Condes</option>
                  <option value="Lo Barnechea">Lo Barnechea</option>
                  <option value="Providencia">Providencia</option>
                  <option value="Ñuñoa">Ñuñoa</option>
                </select>
              </div>

              <div className="px-4 py-2 lg:py-1">
                <label
                  htmlFor="hero-precio"
                  className="block text-[10px] font-medium uppercase tracking-[0.2em] text-white/55 mb-0.5 md:mb-1"
                >
                  Precio
                </label>
                <select
                  id="hero-precio"
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                  className="br-select appearance-none w-full bg-transparent text-sm font-medium text-white focus:outline-none cursor-pointer"
                >
                  <option value="Hasta UF 15.000">Hasta UF 15.000</option>
                  <option value="UF 15.000 – 35.000">UF 15.000 – 35.000</option>
                  <option value="+ UF 35.000">+ UF 35.000</option>
                  <option value="Todos los rangos">Todos los rangos</option>
                </select>
              </div>
            </div>

            {/* Search button */}
            <div className="lg:col-span-2 flex justify-end lg:pl-3">
              <MagneticButton
                type="submit"
                variant="light"
                strength={0.22}
                className="w-full py-3.5 px-6 text-xs uppercase tracking-[0.14em]"
              >
                <Search size={14} strokeWidth={1.8} />
                <span>Buscar</span>
                <ArrowRight size={14} strokeWidth={1.8} className="hidden xl:inline" />
              </MagneticButton>
            </div>
          </div>
        </form>
      </motion.div>
    </section>
  )
}
