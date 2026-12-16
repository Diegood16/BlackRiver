import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Building2, KeyRound, ShieldCheck, TrendingUp } from 'lucide-react'
import { SERVICES } from '../data/siteContent'

const ICON_MAP = {
  building: Building2,
  key: KeyRound,
  shield: ShieldCheck,
  chart: TrendingUp,
}

export default function BentoCard({ service, index = 0, onNavigate }) {
  const shouldReduceMotion = useReducedMotion()
  const Icon = ICON_MAP[service.icon] || Building2

  const isDark = service.variant === 'dark'
  const isOutlined = service.variant === 'outlined'

  const surfaceClass = isDark
    ? 'bg-[#0A0A0A] text-white border-[#0A0A0A] hover:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.45)]'
    : isOutlined
      ? 'bg-white text-[#0A0A0A] border-[#D4D4D4] hover:border-[#0A0A0A]'
      : 'bg-[#F5F5F5] text-[#0A0A0A] border-[#E5E5E5] hover:border-[#0A0A0A]'

  const iconBoxClass = isDark
    ? 'border-white/20 text-white bg-white/[0.04]'
    : 'border-[#0A0A0A]/15 text-[#0A0A0A] bg-white'

  const eyebrowClass = isDark ? 'text-white/55' : 'text-[#737373]'
  const bodyClass = isDark ? 'text-white/75' : 'text-[#525252]'
  const tagClass = isDark
    ? 'border-white/15 text-white/75'
    : 'border-[#0A0A0A]/15 text-[#404040] bg-white/70'

  const arrowBtnClass = isDark
    ? 'border-white/25 text-white group-hover:bg-white group-hover:text-[#0A0A0A] group-hover:border-white'
    : 'border-[#0A0A0A]/20 text-[#0A0A0A] group-hover:bg-[#0A0A0A] group-hover:text-white group-hover:border-[#0A0A0A]'

  return (
    <motion.article
      initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration: 0.65,
        delay: shouldReduceMotion ? 0 : index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      onClick={() => onNavigate?.('#contacto')}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onNavigate?.('#contacto')
        }
      }}
      className={`group relative rounded-[24px] border p-8 lg:p-10 flex flex-col justify-between min-h-[310px] lg:min-h-[340px] transition-all duration-500 ease-out hover:-translate-y-1 cursor-pointer ${surfaceClass} ${service.spanClass}`}
    >
      {/* Top row: Icon + Number */}
      <div className="flex items-start justify-between gap-4">
        <div
          className={`w-12 h-12 rounded-2xl border flex items-center justify-center transition-transform duration-500 group-hover:scale-105 ${iconBoxClass}`}
        >
          <Icon size={21} strokeWidth={1.3} />
        </div>
        <span className={`text-xs font-semibold tracking-[0.22em] ${eyebrowClass}`}>
          {service.index}
        </span>
      </div>

      {/* Bottom content */}
      <div className="mt-10">
        <p className={`text-[10px] font-medium uppercase tracking-[0.22em] mb-2.5 ${eyebrowClass}`}>
          {service.eyebrow}
        </p>
        <div className="flex items-end justify-between gap-6">
          <div>
            <h3 className="text-2xl md:text-3xl font-extrabold tracking-[-0.03em] leading-tight">
              {service.title}
            </h3>
            <p className={`mt-3 text-sm md:text-[15px] font-light leading-relaxed max-w-xl ${bodyClass}`}>
              {service.description}
            </p>
          </div>

          {/* Animated diagonal arrow pill */}
          <div
            aria-hidden="true"
            className={`shrink-0 relative w-11 h-11 rounded-full border overflow-hidden flex items-center justify-center transition-colors duration-300 ${arrowBtnClass}`}
          >
            <ArrowUpRight
              size={18}
              strokeWidth={1.5}
              className="transition-transform duration-300 ease-out group-hover:translate-x-5 group-hover:-translate-y-5"
            />
            <ArrowUpRight
              size={18}
              strokeWidth={1.5}
              className="absolute -translate-x-5 translate-y-5 transition-transform duration-300 ease-out group-hover:translate-x-0 group-hover:translate-y-0"
            />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {service.highlights.map((item) => (
            <span
              key={item}
              className={`px-3 py-1 rounded-full border text-[11px] font-medium tracking-[0.04em] ${tagClass}`}
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  )
}

export function ServicesSection({ onNavigate }) {
  return (
    <section id="servicios" className="bg-white text-[#0A0A0A] py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-16">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#737373] mb-3">
              Servicios Integrales
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-[-0.035em] leading-[1.04] text-[#0A0A0A] max-w-2xl">
              Gestión inmobiliaria de extremo a extremo.
            </h2>
          </div>
          <p className="max-w-sm text-sm font-light text-[#525252] leading-relaxed">
            Cuatro áreas especializadas diseñadas para maximizar valor, liquidez y tranquilidad patrimonial.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {SERVICES.map((service, idx) => (
            <BentoCard
              key={service.id}
              service={service}
              index={idx}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
