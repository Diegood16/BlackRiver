import { motion, useReducedMotion } from 'framer-motion'
import { Building2, Home, Warehouse } from 'lucide-react'
import { BUSINESS_AREAS } from '../data/siteContent'

const AREA_ICONS = {
  home: Home,
  building: Building2,
  warehouse: Warehouse,
}

export default function AreaCard({ area, index = 0, onNavigate }) {
  const shouldReduceMotion = useReducedMotion()
  const Icon = AREA_ICONS[area.icon] || Building2

  return (
    <motion.article
      initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration: 0.65,
        delay: shouldReduceMotion ? 0 : index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group rounded-[22px] bg-[#141414] border border-white/12 overflow-hidden flex flex-col justify-between transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-white/35 hover:shadow-[0_24px_60px_-24px_rgba(255,255,255,0.16)]"
    >
      <div>
        {/* Top grayscale architectural photo */}
        <div className="relative h-52 w-full overflow-hidden bg-[#1D1D1D]">
          <img
            src={area.image}
            alt={area.title}
            loading="lazy"
            className="h-full w-full object-cover grayscale contrast-[1.08] transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/70 via-transparent to-black/20" />
        </div>

        {/* Overlapping circular icon badge on photo seam */}
        <div className="px-7">
          <div className="relative z-10 -mt-8 w-16 h-16 rounded-full bg-white text-[#0A0A0A] border-4 border-[#141414] flex items-center justify-center shadow-lg transition-transform duration-500 group-hover:scale-105">
            <Icon size={24} strokeWidth={1.45} />
          </div>
        </div>

        {/* Card title and copy */}
        <div className="px-7 pt-5 pb-4">
          <h3 className="text-xl sm:text-[1.35rem] font-extrabold tracking-[-0.025em] text-white">
            {area.title}
          </h3>
          <p className="mt-3 text-sm font-light leading-relaxed text-white/70">
            {area.description}
          </p>
        </div>
      </div>

      {/* Ver más CTA button */}
      <div className="px-7 pt-3 pb-8">
        <a
          href="#contacto"
          onClick={(e) => {
            e.preventDefault()
            onNavigate?.('#contacto')
          }}
          className="inline-flex items-center justify-center rounded-full bg-white text-[#0A0A0A] border border-white px-7 py-2.5 text-xs font-semibold tracking-[0.06em] hover:bg-transparent hover:text-white transition-colors duration-300"
        >
          {area.cta}
        </a>
      </div>
    </motion.article>
  )
}

export function AreasSection({ onNavigate, content = BUSINESS_AREAS }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section id="areas" className="bg-[#0A0A0A] text-white py-24 md:py-32 bg-grain">
      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-10">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-14 md:mb-16"
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-white/55 mb-3">
            {content.eyebrow}
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-[2.85rem] font-extrabold tracking-[-0.035em] leading-[1.06] text-white">
            <span>{content.titleLight}</span>{' '}
            <span className="text-white/55">{content.titleMuted}</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base font-light leading-relaxed text-white/70">
            {content.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {content.items.map((area, idx) => (
            <AreaCard key={area.id} area={area} index={idx} onNavigate={onNavigate} />
          ))}
        </div>
      </div>
    </section>
  )
}
