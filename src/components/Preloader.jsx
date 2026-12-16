import { useEffect } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import BrandLogo from './BrandLogo'

export default function Preloader({ isVisible, onComplete }) {
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    if (!isVisible) return undefined
    const timeoutMs = shouldReduceMotion ? 50 : 2150
    const timer = window.setTimeout(() => {
      onComplete?.()
    }, timeoutMs)
    return () => window.clearTimeout(timer)
  }, [isVisible, onComplete, shouldReduceMotion])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="blackriver-preloader"
          initial={{ opacity: 1 }}
          exit={
            shouldReduceMotion
              ? { opacity: 0 }
              : {
                  opacity: 0,
                  y: -18,
                  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
                }
          }
          aria-label="Cargando BlackRiver"
          role="status"
          className="fixed inset-0 z-[100] bg-[#0A0A0A] flex flex-col items-center justify-center overflow-hidden bg-grain"
        >
          <div className="relative z-10 flex items-center justify-center w-64 h-64 sm:w-72 sm:h-72">
            {/* Circular SVG ring drawing clockwise around the logo */}
            <svg
              viewBox="0 0 240 240"
              className="absolute inset-0 w-full h-full -rotate-90"
              aria-hidden="true"
            >
              <circle
                cx="120"
                cy="120"
                r="108"
                fill="none"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="1.25"
              />
              <motion.circle
                cx="120"
                cy="120"
                r="108"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="1.75"
                strokeLinecap="round"
                initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0, opacity: 0.4 }}
                animate={{ pathLength: 1, opacity: 0.9 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 1.75,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            </svg>

            {/* Centered BlackRiver wordmark */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center gap-3 px-6"
            >
              <BrandLogo className="h-7 sm:h-8 w-auto" />
              <span className="text-[9px] font-medium uppercase tracking-[0.28em] text-white/45">
                Real Estate
              </span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
