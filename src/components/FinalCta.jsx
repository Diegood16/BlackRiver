import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import MagneticButton from './MagneticButton'

export default function FinalCta() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contacto" className="bg-white text-[#0A0A0A] py-20 md:py-28 px-4 sm:px-6 lg:px-10">
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-7xl mx-auto rounded-[28px] lg:rounded-[36px] bg-[#0A0A0A] text-white border border-black/10 p-8 sm:p-12 lg:p-16 xl:p-20 overflow-hidden bg-grain shadow-[0_30px_90px_-30px_rgba(0,0,0,0.35)]"
      >
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left headline + magnetic CTA */}
          <div className="lg:col-span-6">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-white/55 mb-4">
              Contacto Privado
            </p>
            <h2 className="text-4xl sm:text-5xl xl:text-[3.75rem] font-extrabold tracking-[-0.04em] leading-[0.98] text-white">
              Hablemos de tu próxima propiedad.
            </h2>
            <p className="mt-6 text-base md:text-lg font-light text-white/70 leading-relaxed max-w-lg">
              Agenda una reunión confidencial con nuestro equipo para evaluar compra, venta, arriendo o administración de tu cartera.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <MagneticButton
                as="a"
                href="#contacto-form"
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById('cta-nombre')?.focus()
                }}
                variant="light"
                strength={0.25}
                className="px-7 py-4 text-xs uppercase tracking-[0.14em]"
              >
                <span>Agendar reunión privada</span>
                <ArrowRight size={15} strokeWidth={1.8} />
              </MagneticButton>

              <div className="text-xs font-light text-white/60 leading-relaxed">
                <span className="block text-white font-medium">+56 2 2840 9100</span>
                <span>contacto@blackriver.cl</span>
              </div>
            </div>
          </div>

          {/* Right visual contact form */}
          <div className="lg:col-span-6" id="contacto-form">
            <div className="rounded-[24px] bg-white/[0.04] border border-white/12 p-6 sm:p-8 backdrop-blur-md">
              {submitted ? (
                <div className="py-10 text-center flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-white text-[#0A0A0A] flex items-center justify-center mb-5">
                    <Check size={20} strokeWidth={2} />
                  </div>
                  <p className="text-xs font-medium uppercase tracking-[0.22em] text-white/55 mb-2">
                    Maqueta visual
                  </p>
                  <h3 className="text-xl font-bold tracking-[-0.02em] text-white">
                    Consulta registrada correctamente
                  </h3>
                  <p className="mt-2 text-sm font-light text-white/70 max-w-sm">
                    Un socio asesor de BlackRiver se pondrá en contacto contigo en menos de 24 horas hábiles.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false)
                      setFormData({ name: '', email: '', message: '' })
                    }}
                    className="mt-7 rounded-full border border-white/25 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-white hover:text-[#0A0A0A] transition-colors"
                  >
                    Enviar otro mensaje
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label
                      htmlFor="cta-nombre"
                      className="block text-[10px] font-medium uppercase tracking-[0.22em] text-white/55 mb-2"
                    >
                      Nombre completo
                    </label>
                    <input
                      id="cta-nombre"
                      type="text"
                      required
                      placeholder="Ej. Matías Valdivieso"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full rounded-2xl bg-[#0A0A0A]/80 border border-white/15 px-4 py-3.5 text-sm font-normal text-white placeholder:text-white/30 focus:outline-none focus:border-white transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="cta-email"
                      className="block text-[10px] font-medium uppercase tracking-[0.22em] text-white/55 mb-2"
                    >
                      Correo electrónico
                    </label>
                    <input
                      id="cta-email"
                      type="email"
                      required
                      placeholder="nombre@empresa.cl"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full rounded-2xl bg-[#0A0A0A]/80 border border-white/15 px-4 py-3.5 text-sm font-normal text-white placeholder:text-white/30 focus:outline-none focus:border-white transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="cta-mensaje"
                      className="block text-[10px] font-medium uppercase tracking-[0.22em] text-white/55 mb-2"
                    >
                      Mensaje
                    </label>
                    <textarea
                      id="cta-mensaje"
                      rows={3}
                      required
                      placeholder="Cuéntanos si buscas comprar, arrendar o administrar una propiedad."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full resize-none rounded-2xl bg-[#0A0A0A]/80 border border-white/15 px-4 py-3.5 text-sm font-normal text-white placeholder:text-white/30 focus:outline-none focus:border-white transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full bg-white text-[#0A0A0A] border border-white py-3.5 px-6 text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#0A0A0A] hover:text-white transition-colors duration-300 flex items-center justify-center gap-2"
                  >
                    <span>Enviar consulta</span>
                    <ArrowRight size={14} strokeWidth={1.8} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
