import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'

const VARIANT_CLASSES = {
  light:
    'bg-white text-[#0A0A0A] border border-white hover:bg-[#0A0A0A] hover:text-white',
  dark:
    'bg-[#0A0A0A] text-white border border-[#0A0A0A] hover:bg-white hover:text-[#0A0A0A]',
  outlineLight:
    'bg-transparent text-white border border-white/35 hover:bg-white hover:text-[#0A0A0A] hover:border-white',
}

export default function MagneticButton({
  children,
  variant = 'light',
  className = '',
  strength = 0.28,
  as = 'button',
  href,
  onClick,
  type = 'button',
  ...props
}) {
  const ref = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 260, damping: 18, mass: 0.4 })
  const springY = useSpring(y, { stiffness: 260, damping: 18, mass: 0.4 })

  const handleMouseMove = (e) => {
    if (shouldReduceMotion || !ref.current) return
    if (window.matchMedia('(pointer: coarse)').matches) return
    const rect = ref.current.getBoundingClientRect()
    const offsetX = e.clientX - (rect.left + rect.width / 2)
    const offsetY = e.clientY - (rect.top + rect.height / 2)
    x.set(offsetX * strength)
    y.set(offsetY * strength)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  const baseClass =
    'inline-flex items-center justify-center gap-2.5 rounded-full font-semibold tracking-[0.04em] transition-colors duration-300 select-none'
  const combinedClass = `${baseClass} ${VARIANT_CLASSES[variant] || VARIANT_CLASSES.light} ${className}`

  const Component = as === 'a' ? motion.a : motion.button

  return (
    <Component
      ref={ref}
      type={as === 'button' ? type : undefined}
      href={as === 'a' ? href : undefined}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={shouldReduceMotion ? undefined : { x: springX, y: springY }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
      className={combinedClass}
      {...props}
    >
      {children}
    </Component>
  )
}
