import { motion, useReducedMotion } from 'framer-motion'
import ScrollIndicator from './ScrollIndicator'
import { HERO_BG_IMAGE, HERO_CONTENT } from '../data/siteContent'

export default function Hero({ onNavigate, ready = true, content = HERO_CONTENT }) {
  const shouldReduceMotion = useReducedMotion()

  const handleScrollDown = () => {
    if (onNavigate) {
      onNavigate('#que-hacemos')
    } else {
      document.querySelector('#que-hacemos')?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="hero"
      className="relative min-h-[820px] lg:min-h-[86vh] w-full bg-[#0A0A0A] text-white flex flex-col justify-between pt-28 pb-32 md:pt-36 md:pb-36 overflow-hidden bg-grain"
    >
      {/* Subtle animated monochrome architectural background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.img
          src={HERO_BG_IMAGE}
          alt="Arquitectura contemporánea en blanco y negro"
          initial={shouldReduceMotion ? false : { scale: 1.08 }}
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  scale: [1.08, 1.02, 1.08],
                  x: ['0%', '-1.5%', '0%'],
                }
          }
          transition={{
            duration: 24,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="h-full w-full object-cover object-center grayscale contrast-[1.12] brightness-[0.34]"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(255,255,255,0.08),transparent_58%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/80 via-[#0A0A0A]/45 to-[#0A0A0A]" />
      </div>

      {/* Main centered composition matching gsicapital.cl */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 lg:px-10 my-auto flex flex-col items-center">
        {/* Centered Logo + Decorative Drawn Circle */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.95 }}
          animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.75, delay: shouldReduceMotion ? 0 : 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex items-center justify-center py-4 md:py-6"
        >
          <div className="relative flex items-center justify-end pr-[8.5%] w-[164px] h-[164px] sm:w-[186px] sm:h-[186px] md:w-[206px] md:h-[206px]">
            <svg
              viewBox="0 0 220 220"
              className="pointer-events-none absolute inset-0 w-full h-full"
              aria-hidden="true"
            >
              <motion.path
                d="M 206.2 128.7 A 98 98 0 1 1 206.2 91.3"
                fill="none"
                stroke="rgba(255,255,255,0.52)"
                strokeWidth="1.6"
                strokeLinecap="round"
                initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                animate={ready ? { pathLength: 1 } : { pathLength: 0 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 1.4,
                  delay: shouldReduceMotion ? 0 : 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            </svg>

            <span className="relative z-10 text-[2rem] sm:text-[2.35rem] md:text-[2.65rem] font-extrabold tracking-[-0.03em] text-white select-none">
              Black
            </span>

            <span
              aria-hidden="true"
              className="absolute right-[3.5%] top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-white"
            />
          </div>

          <span className="-ml-1 sm:-ml-0.5 text-[2rem] sm:text-[2.35rem] md:text-[2.65rem] font-light tracking-[0.01em] text-white/95 select-none">
            River
          </span>
        </motion.div>

        {/* Bracketed Two-Column Headline & Positioning Block */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.75, delay: shouldReduceMotion ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-6 md:mt-10 w-full max-w-4xl px-2 md:px-14 py-6 md:py-8"
        >
          <span
            aria-hidden="true"
            className="hidden md:block pointer-events-none absolute left-0 top-0 bottom-0 w-4 border-l border-t border-b border-white/35"
          />
          <span
            aria-hidden="true"
            className="hidden md:block pointer-events-none absolute right-0 top-0 bottom-0 w-4 border-r border-t border-b border-white/35"
          />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-0 items-center text-center md:text-left">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.7, delay: shouldReduceMotion ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="md:col-span-5 md:pr-8 md:text-right"
            >
              <h1 className="text-2xl sm:text-3xl lg:text-[2.15rem] font-extrabold tracking-[-0.03em] leading-[1.12] text-white">
                <span className="block text-white/75 font-semibold">
                  {content.headlinePrefix}
                </span>
                <span className="block text-white">{content.headlineEmphasis}</span>
              </h1>
            </motion.div>

            <div className="md:col-span-1 flex items-center justify-center">
              <span className="block w-48 h-px md:w-px md:h-20 bg-white/30" />
            </div>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.7, delay: shouldReduceMotion ? 0 : 0.56, ease: [0.22, 1, 0.36, 1] }}
              className="md:col-span-6 md:pl-8"
            >
              <p className="text-base sm:text-lg md:text-[1.15rem] font-light leading-relaxed text-white/85 max-w-md mx-auto md:mx-0">
                {content.positioning}
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* Bottom Scroll Indicator */}
        <div className="mt-10 md:mt-12">
          <ScrollIndicator
            onClick={handleScrollDown}
            label={content.scrollLabel}
            ariaLabel={content.scrollAriaLabel}
            ready={ready}
          />
        </div>
      </div>
    </section>
  )
}
