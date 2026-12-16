import { useCallback, useEffect, useRef } from 'react'
import { MotionConfig } from 'framer-motion'
import Lenis from 'lenis'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import { StatsSection } from './components/StatCounter'
import { FeaturedProperties } from './components/PropertyCard'
import { ServicesSection } from './components/BentoCard'
import EditorialValues from './components/EditorialValues'
import FinalCta from './components/FinalCta'
import Footer from './components/Footer'

export default function App() {
  const lenisRef = useRef(null)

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

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0A0A0A] text-white font-sans">
        <Navbar onNavigate={scrollToSection} />
        <main>
          <Hero onNavigate={scrollToSection} />
          <StatsSection />
          <FeaturedProperties onNavigate={scrollToSection} />
          <ServicesSection onNavigate={scrollToSection} />
          <EditorialValues />
          <FinalCta />
        </main>
        <Footer onNavigate={scrollToSection} />
      </div>
    </MotionConfig>
  )
}
