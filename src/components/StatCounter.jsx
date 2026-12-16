import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { STATS } from '../data/siteContent'

function formatStatNumber(num, format) {
  if (format === 'dot') {
    return Math.round(num)
      .toString()
      .replace(/\B(?=(\d{3})+(?!\d))/g, '.')
  }
  return Math.round(num).toString()
}

export function StatCounter({ value, prefix = '', suffix = '', format = 'plain', label, detail, index = 0 }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.35 })
  const shouldReduceMotion = useReducedMotion()
  const [displayValue, setDisplayValue] = useState(shouldReduceMotion ? value : 0)

  useEffect(() => {
    if (shouldReduceMotion) {
      setDisplayValue(value)
      return
    }
    if (!isInView) return

    let frameId = 0
    const duration = 1500
    const startTime = performance.now()

    const tick = (now) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplayValue(value * eased)

      if (progress < 1) {
        frameId = requestAnimationFrame(tick)
      } else {
        setDisplayValue(value)
      }
    }

    frameId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameId)
  }, [isInView, value, shouldReduceMotion])

  return (
    <motion.div
      ref={ref}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: shouldReduceMotion ? 0 : index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="py-8 md:py-10 md:px-8 first:md:pl-0 last:md:pr-0 flex flex-col justify-between"
    >
      <div>
        <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#737373] block mb-4">
          {String(index + 1).padStart(2, '0')}
        </span>
        <div className="text-4xl sm:text-5xl xl:text-[3.5rem] font-extrabold tracking-[-0.04em] leading-none text-[#0A0A0A] tabular-nums">
          {prefix}
          {formatStatNumber(displayValue, format)}
          {suffix}
        </div>
      </div>

      <div className="mt-6">
        <p className="text-sm font-semibold uppercase tracking-[0.12em] text-[#0A0A0A]">
          {label}
        </p>
        <p className="mt-1.5 text-sm font-light text-[#525252] leading-relaxed">
          {detail}
        </p>
      </div>
    </motion.div>
  )
}

export function StatsSection() {
  return (
    <section id="cifras" className="bg-white text-[#0A0A0A] py-20 md:py-28 border-b border-[#E5E5E5]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 md:pb-12 border-b border-[#E5E5E5]">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#737373] mb-3">
              Trayectoria verificable
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-[-0.035em] leading-[1.05] text-[#0A0A0A]">
              Respaldo en cada métrica.
            </h2>
          </div>
          <p className="max-w-md text-sm md:text-base font-light text-[#525252] leading-relaxed">
            Resultados sostenidos en corretaje residencial, colocación corporativa y administración de activos inmobiliarios.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:gap-x-8 lg:gap-x-0 lg:divide-x divide-[#E5E5E5]">
          {STATS.map((stat, idx) => (
            <StatCounter key={stat.label} {...stat} index={idx} />
          ))}
        </div>
      </div>
    </section>
  )
}
