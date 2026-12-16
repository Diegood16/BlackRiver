import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { EDITORIAL_VALUES } from '../data/siteContent'

export default function EditorialValues() {
  const [activeIndex, setActiveIndex] = useState(0)
  const itemRefs = useRef([])
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    const updateActiveByViewport = () => {
      const targetY = window.innerHeight * 0.42
      let closestIdx = 0
      let minDistance = Infinity

      itemRefs.current.forEach((el, idx) => {
        if (!el) return
        const rect = el.getBoundingClientRect()
        const center = rect.top + rect.height / 2
        const distance = Math.abs(center - targetY)
        if (distance < minDistance) {
          minDistance = distance
          closestIdx = idx
        }
      })

      setActiveIndex(closestIdx)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting)
        if (visible.length > 0) {
          updateActiveByViewport()
        }
      },
      {
        rootMargin: '-30% 0px -35% 0px',
        threshold: [0.1, 0.4, 0.7],
      },
    )

    itemRefs.current.forEach((el) => {
      if (el) observer.observe(el)
    })

    window.addEventListener('scroll', updateActiveByViewport, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', updateActiveByViewport)
    }
  }, [])

  const activeItem = EDITORIAL_VALUES[activeIndex] || EDITORIAL_VALUES[0]

  return (
    <section id="nosotros" className="bg-[#0A0A0A] text-white py-24 md:py-32 bg-grain">
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-3xl mb-16 md:mb-24">
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-white/55 mb-3">
            Por qué BlackRiver
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-[-0.035em] leading-[1.04] text-white">
            Cuatro principios que sostienen cada cierre.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left editorial column */}
          <div className="lg:col-span-6 divide-y divide-white/15 border-y border-white/15">
            {EDITORIAL_VALUES.map((item, idx) => {
              const isActive = idx === activeIndex
              return (
                <div
                  key={item.number}
                  ref={(el) => {
                    itemRefs.current[idx] = el
                  }}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className="py-10 md:py-14 lg:py-16 cursor-pointer transition-opacity duration-500"
                >
                  {/* Mobile inline image */}
                  <div className="lg:hidden mb-6 rounded-[20px] overflow-hidden aspect-[16/10] border border-white/15 bg-[#141414]">
                    <img
                      src={item.image}
                      alt={`${item.title} — ${item.caption}`}
                      loading="lazy"
                      className="h-full w-full object-cover grayscale contrast-[1.08]"
                    />
                  </div>

                  <div className="flex items-baseline justify-between gap-4">
                    <span
                      className={`text-5xl md:text-6xl font-extrabold tracking-[-0.04em] transition-colors duration-500 ${
                        isActive ? 'text-white' : 'text-white/25'
                      }`}
                    >
                      {item.number}
                    </span>
                    <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-white/45">
                      Pilar {item.number} / 04
                    </span>
                  </div>

                  <h3
                    className={`mt-5 text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] transition-colors duration-500 ${
                      isActive ? 'text-white' : 'text-white/45'
                    }`}
                  >
                    {item.title}
                  </h3>

                  <p
                    className={`mt-2 text-xs font-semibold uppercase tracking-[0.18em] transition-colors duration-500 ${
                      isActive ? 'text-white/75' : 'text-white/35'
                    }`}
                  >
                    {item.subtitle}
                  </p>

                  <p
                    className={`mt-4 text-sm md:text-base font-light leading-relaxed max-w-xl transition-colors duration-500 ${
                      isActive ? 'text-white/80' : 'text-white/40'
                    }`}
                  >
                    {item.description}
                  </p>
                </div>
              )
            })}
          </div>

          {/* Right sticky image panel (Desktop) */}
          <div className="hidden lg:block lg:col-span-6 lg:sticky lg:top-28">
            <div className="relative rounded-[28px] overflow-hidden aspect-[4/5] border border-white/15 bg-[#141414] shadow-[0_30px_80px_rgba(0,0,0,0.65)]">
              {EDITORIAL_VALUES.map((item, idx) => {
                const isActive = idx === activeIndex
                return (
                  <motion.img
                    key={item.number}
                    src={item.image}
                    alt={`${item.title} — ${item.caption}`}
                    initial={false}
                    animate={{
                      opacity: isActive ? 1 : 0,
                      scale: shouldReduceMotion ? 1 : isActive ? 1 : 1.04,
                    }}
                    transition={{
                      opacity: { duration: shouldReduceMotion ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] },
                      scale: { duration: shouldReduceMotion ? 0 : 0.85, ease: [0.22, 1, 0.36, 1] },
                    }}
                    className="absolute inset-0 h-full w-full object-cover grayscale contrast-[1.08]"
                    style={{ zIndex: isActive ? 2 : 1 }}
                  />
                )
              })}

              <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#0A0A0A]/90 via-transparent to-black/20 pointer-events-none" />

              {/* Bottom caption & progress indicators */}
              <div className="absolute inset-x-0 bottom-0 z-20 p-8 flex items-end justify-between gap-6">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-white/60">
                    {activeItem.number} — {activeItem.title}
                  </p>
                  <p className="mt-1.5 text-sm font-light text-white/90">
                    {activeItem.caption}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {EDITORIAL_VALUES.map((item, idx) => (
                    <button
                      key={item.number}
                      type="button"
                      aria-label={`Ver pilar ${item.number}: ${item.title}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        idx === activeIndex ? 'w-7 bg-white' : 'w-2 bg-white/30 hover:bg-white/60'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
