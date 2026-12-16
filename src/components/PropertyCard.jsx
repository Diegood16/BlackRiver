import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Bath, BedDouble, Heart, Maximize2 } from 'lucide-react'
import properties from '../data/properties.json'

export default function PropertyCard({ property, index = 0 }) {
  const [liked, setLiked] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  const isVenta = property.operation === 'Venta'

  return (
    <motion.article
      initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.65,
        delay: shouldReduceMotion ? 0 : (index % 3) * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative rounded-[24px] bg-[#121212] border border-white/10 overflow-hidden transition-all duration-500 ease-out hover:-translate-y-2 hover:border-white/35 hover:shadow-[0_24px_60px_-20px_rgba(255,255,255,0.16)] flex flex-col"
    >
      {/* Subtle luminous rim border highlight on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20"
      />

      {/* Property Photo */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1A1A1A]">
        <img
          src={property.image}
          alt={property.title}
          loading="lazy"
          className="h-full w-full object-cover grayscale contrast-[1.08] transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-black/35 opacity-80" />

        {/* Operation badge */}
        <span
          className={`absolute top-4 left-4 px-3.5 py-1.5 rounded-full text-[10px] font-semibold uppercase tracking-[0.2em] ${
            isVenta
              ? 'bg-white text-[#0A0A0A]'
              : 'bg-[#0A0A0A]/80 text-white border border-white/30 backdrop-blur-md'
          }`}
        >
          {property.operation}
        </span>

        {/* Monochrome favorite button */}
        <button
          type="button"
          onClick={() => setLiked((prev) => !prev)}
          aria-label={liked ? `Quitar ${property.title} de favoritos` : `Guardar ${property.title} en favoritos`}
          aria-pressed={liked}
          className={`absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center border backdrop-blur-md transition-all duration-300 ${
            liked
              ? 'bg-white text-[#0A0A0A] border-white scale-105'
              : 'bg-[#0A0A0A]/70 text-white/85 border-white/25 hover:bg-white hover:text-[#0A0A0A] hover:border-white'
          }`}
        >
          <Heart
            size={16}
            strokeWidth={1.6}
            className={`transition-transform duration-300 ${liked ? 'fill-[#0A0A0A] scale-110' : ''}`}
          />
        </button>
      </div>

      {/* Property Details */}
      <div className="p-6 md:p-7 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/50 truncate">
            {property.comuna} · {property.sector}
          </p>
          <h3 className="mt-2 text-lg md:text-xl font-bold tracking-[-0.02em] text-white leading-snug">
            {property.title}
          </h3>
          <p className="mt-4 text-2xl md:text-[1.65rem] font-extrabold tracking-[-0.03em] text-white">
            {property.price}
          </p>
        </div>

        <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between gap-3 text-xs font-normal text-white/70">
          <span className="inline-flex items-center gap-1.5">
            <Maximize2 size={14} strokeWidth={1.4} className="text-white/50" />
            <span>{property.area} m²</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <BedDouble size={14} strokeWidth={1.4} className="text-white/50" />
            <span>{property.bedrooms} dorm.</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Bath size={14} strokeWidth={1.4} className="text-white/50" />
            <span>{property.bathrooms} baños</span>
          </span>
        </div>
      </div>
    </motion.article>
  )
}

export function FeaturedProperties({ onNavigate }) {
  return (
    <section id="propiedades" className="bg-[#0A0A0A] text-white py-24 md:py-32 bg-grain">
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 md:mb-16">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-white/55 mb-3">
              Selección Curada
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-[-0.035em] leading-[1.04] text-white max-w-2xl">
              Propiedades destacadas.
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <p className="max-w-sm text-sm font-light text-white/65 leading-relaxed">
              Activos residenciales elegidos por su arquitectura, emplazamiento y solidez patrimonial.
            </p>
            <a
              href="#contacto"
              onClick={(e) => {
                e.preventDefault()
                onNavigate?.('#contacto')
              }}
              className="shrink-0 inline-flex items-center justify-center rounded-full border border-white/25 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white hover:bg-white hover:text-[#0A0A0A] transition-colors duration-300"
            >
              Solicitar dossier
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {properties.map((property, idx) => (
            <PropertyCard key={property.id} property={property} index={idx} />
          ))}
        </div>
      </div>
    </section>
  )
}
