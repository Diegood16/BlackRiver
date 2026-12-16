import { useCallback, useEffect, useRef, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Lenis from 'lenis'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import { StatsSection } from './components/StatCounter'
import { WhatWeDoSection } from './components/FeatureBlock'
import { AreasSection } from './components/AreaCard'
import { ValuesSection } from './components/ValueItem'
import Footer from './components/Footer'
import { SITE_CONTENT } from './data/siteContent'

export default function App() {
  const [lang, setLang] = useState('ES')
  const lenisRef = useRef(null)

  useEffect(() => {
    document.documentElement.lang = lang.toLowerCase()
  }, [lang])

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return undefined

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    lenisRef.current = lenis
    let rafId = 0

    const raf = (time) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }

    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  const scrollToSection = useCallback((selector) => {
    const target = document.querySelector(selector)
    if (!target) return

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: selector === '#hero' ? 0 : -88 })
      return
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' })
  }, [])

  const content = SITE_CONTENT[lang] || SITE_CONTENT.ES

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0A0A0A] text-white font-sans">
        <Navbar
          onNavigate={scrollToSection}
          navItems={content.navItems}
          lang={lang}
          onChangeLang={setLang}
        />
        <main>
          <Hero onNavigate={scrollToSection} content={content.hero} />
          <StatsSection stats={content.stats} />
          <WhatWeDoSection content={content.whatWeDo} />
          <AreasSection onNavigate={scrollToSection} content={content.businessAreas} />
          <ValuesSection onNavigate={scrollToSection} content={content.values} />
        </main>
        <Footer onNavigate={scrollToSection} content={content.footer} />
      </div>
    </MotionConfig>
  )
}
