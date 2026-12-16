import { motion, useReducedMotion } from 'framer-motion'
import { CheckCircle2, FileText, Handshake } from 'lucide-react'
import { WHAT_WE_DO, WHAT_WE_DO_BG_IMAGE } from '../data/siteContent'

const PILLAR_ICONS = {
  checkCircle: CheckCircle2,
  handshake: Handshake,
  fileText: FileText,
}

export default function FeatureBlock({ pillar, index = 0 }) {
  const shouldReduceMotion = useReducedMotion()
  const Icon = PILLAR_ICONS[pillar.icon] || CheckCircle2

  return (
    <motion.article
      initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: 0.65,
        delay: shouldReduceMotion ? 0 : index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="rounded-[20px] bg-white/84 backdrop-blur-md border border-[#E5E5E5] px-6 py-6 sm:px-8 sm:py-7 shadow-[0_14px_40px_-24px_rgba(0,0,0,0.18)] hover:border-[#0A0A0A]/30 transition-colors duration-300"
    >
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-start sm:items-center">
        <div className="sm:col-span-5 flex items-center gap-4">
          <div className="shrink-0 w-10 h-10 rounded-full bg-[#0A0A0A] text-white flex items-center justify-center">
            <Icon size={18} strokeWidth={1.6} />
          </div>
          <h3 className="text-base sm:text-lg font-extrabold tracking-[-0.02em] text-[#0A0A0A] leading-tight">
            {pillar.title}
          </h3>
        </div>

        <p className="sm:col-span-7 text-sm font-light leading-relaxed text-[#404040]">
          {pillar.description}
        </p>
      </div>
    </motion.article>
  )
}

export function WhatWeDoSection({ content = WHAT_WE_DO }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="que-hacemos"
      className="relative bg-[#F5F5F5] text-[#0A0A0A] pt-20 pb-24 md:pt-28 md:pb-32 overflow-hidden"
    >
      {/* Subtle monochrome architectural backdrop fading smoothly from the top light canvas */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] z-0">
        <img
          src={WHAT_WE_DO_BG_IMAGE}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover object-bottom grayscale contrast-[1.06] opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#F5F5F5] via-[#F5F5F5]/75 to-[#F5F5F5]/45" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left column: Intro copy */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 text-center lg:text-left"
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#737373] mb-3">
              {content.eyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-[2.85rem] font-extrabold tracking-[-0.035em] leading-[1.05] text-[#0A0A0A]">
              <span>{content.titleDark}</span>{' '}
              <span className="text-[#737373]">{content.titleMuted}</span>
            </h2>
            <p className="mt-5 text-base font-light leading-relaxed text-[#525252] max-w-md mx-auto lg:mx-0">
              {content.intro}
            </p>
          </motion.div>

          {/* Right column: 3 stacked FeatureBlocks */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {content.pillars.map((pillar, idx) => (
              <FeatureBlock key={pillar.id} pillar={pillar} index={idx} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
