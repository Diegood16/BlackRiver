import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'

export default function ScrollIndicator({
  onClick,
  label = 'Explorar',
  ariaLabel = 'Bajar a la siguiente sección',
  ready = true,
}) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
      animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
      transition={{ duration: 0.65, delay: shouldReduceMotion ? 0 : 0.72, ease: [0.22, 1, 0.36, 1] }}
      className="group inline-flex flex-col items-center gap-2 text-white/65 hover:text-white transition-colors duration-300"
    >
      <span className="text-[10px] font-medium uppercase tracking-[0.26em]">
        {label}
      </span>
      <span className="w-10 h-10 rounded-full border border-white/25 group-hover:border-white group-hover:bg-white group-hover:text-[#0A0A0A] flex items-center justify-center transition-all duration-300">
        <motion.span
          animate={shouldReduceMotion ? undefined : { y: [0, 3.5, 0] }}
          transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
          className="flex items-center justify-center"
        >
          <ArrowDown size={15} strokeWidth={1.6} />
        </motion.span>
      </span>
    </motion.button>
  )
}
