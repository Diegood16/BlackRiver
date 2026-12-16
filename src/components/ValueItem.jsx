import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Award, CheckCircle2, Layers, Lightbulb } from 'lucide-react'
import { VALUES_CONTENT } from '../data/siteContent'

const VALUE_ICONS = {
  checkCircle: CheckCircle2,
  award: Award,
  lightbulb: Lightbulb,
  layers: Layers,
}

export default function ValueItem({ item, index = 0, onNavigate }) {
  const shouldReduceMotion = useReducedMotion()
  const Icon = VALUE_ICONS[item.icon] || CheckCircle2

  return (
    <motion.article
      initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.65,
        delay: shouldReduceMotion ? 0 : index * 0.09,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="flex flex-col items-center text-center justify-between"
    >
      <div className="flex flex-col items-center">
        <div className="w-14 h-14 rounded-full bg-[#0A0A0A] text-white flex items-center justify-center mb-6 shadow-sm">
          <Icon size={22} strokeWidth={1.45} />
        </div>
        <h3 className="text-lg sm:text-xl font-extrabold tracking-[-0.02em] text-[#0A0A0A]">
          {item.title}
        </h3>
        <p className="mt-3 text-sm font-light leading-relaxed text-[#525252] max-w-xs">
          {item.description}
        </p>
      </div>

      <a
        href="#contacto"
        onClick={(e) => {
          e.preventDefault()
          onNavigate?.('#contacto')
        }}
        className="group mt-7 inline-flex items-center gap-2 rounded-full border border-[#D4D4D4] bg-white px-5 py-2 text-xs font-semibold tracking-[0.04em] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white hover:border-[#0A0A0A] transition-colors duration-300"
      >
        <span>{item.cta}</span>
        <ArrowRight
          size={13}
          strokeWidth={1.8}
          className="transition-transform duration-300 group-hover:translate-x-0.5"
        />
      </a>
    </motion.article>
  )
}

export function ValuesSection({ onNavigate, content = VALUES_CONTENT }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="valores"
      className="bg-gradient-to-b from-white via-[#F5F5F5] to-[#EAEAEA] text-[#0A0A0A] py-24 md:py-32 border-t border-[#E5E5E5]"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16 md:mb-20"
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#737373] mb-3">
            {content.eyebrow}
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-[2.85rem] font-extrabold tracking-[-0.035em] leading-[1.06] text-[#0A0A0A]">
            <span>{content.titleDark}</span>{' '}
            <span className="text-[#737373]">{content.titleMuted}</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {content.items.map((item, idx) => (
            <ValueItem key={item.id} item={item} index={idx} onNavigate={onNavigate} />
          ))}
        </div>
      </div>
    </section>
  )
}
