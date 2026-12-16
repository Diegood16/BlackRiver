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

export function StatCounter({
  value,
  prefix = '',
  suffix = '',
  format = 'plain',
  label,
  index = 0,
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.35 })
  const shouldReduceMotion = useReducedMotion()
  const [displayValue, setDisplayValue] = useState(shouldReduceMotion ? value : 0)

  useEffect(() => {
    if (shouldReduceMotion) {
      setDisplayValue(value)
      return undefined
    }
    if (!isInView) return undefined

    let frameId = 0
    const duration = 1700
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
      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: 0.55,
        delay: shouldReduceMotion ? 0 : index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="flex md:flex-col items-center justify-between md:justify-center text-left md:text-center gap-4 md:gap-2 py-4 md:py-1.5 px-5 md:px-7"
    >
      <div className="text-3xl sm:text-[2.1rem] lg:text-[2.35rem] font-extrabold tracking-[-0.035em] leading-none text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.28)] tabular-nums whitespace-nowrap flex items-baseline justify-center">
        {prefix && (
          <span className="text-[0.68em] font-bold tracking-[-0.02em] mr-0.5">
            {prefix}
          </span>
        )}
        <span>{formatStatNumber(displayValue, format)}</span>
        {suffix && (
          <span className="text-[0.72em] font-bold tracking-[-0.01em] ml-0.5">
            {suffix}
          </span>
        )}
      </div>
      <p className="text-[11px] sm:text-xs font-medium text-white/85 md:text-[#262626] leading-snug max-w-[170px] text-right md:text-center">
        {label}
      </p>
    </motion.div>
  )
}

export function StatsSection({ ready = true, stats = STATS }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="cifras"
      aria-label="Cifras clave de BlackRiver"
      className="relative z-20 -mt-16 md:-mt-[68px] px-5 sm:px-6 lg:px-10"
    >
      {/* Split backdrop so the lower 50% of the pill rests over #F5F5F5 while the upper 50% floats over the dark Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 top-1/2 bg-[#F5F5F5] -z-10"
      />

      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
        transition={{ duration: 0.7, delay: shouldReduceMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-6xl mx-auto rounded-[28px] md:rounded-full bg-gradient-to-b from-[#2A2A2A]/90 to-[#404040]/90 md:from-white/22 md:via-white/35 md:to-white/92 backdrop-blur-xl border border-white/25 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.28)] py-3 md:py-5 px-4 md:px-8"
      >
        <div className="grid grid-cols-1 md:grid-cols-[1.45fr_1fr_1fr_1fr] divide-y md:divide-y-0 md:divide-x divide-white/20 md:divide-[#0A0A0A]/20">
          {stats.map((stat, idx) => (
            <StatCounter key={`${idx}-${stat.label}`} {...stat} index={idx} />
          ))}
        </div>
      </motion.div>
    </section>
  )
}
