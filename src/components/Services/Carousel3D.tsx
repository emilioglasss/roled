'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CONFIG } from '@/lib/config'

export default function Carousel3D() {
  const [active, setActive] = useState(0)
  const services = CONFIG.services
  const count = services.length

  const prev = () => setActive((a) => (a - 1 + count) % count)
  const next = () => setActive((a) => (a + 1) % count)

  return (
    <div className="relative">
      <div
        className="relative flex items-center justify-center min-h-[480px]"
        style={{ perspective: '1400px' }}
      >
        {services.map((service, i) => {
          const offset = i - active
          const absOffset = Math.abs(offset)

          const rotateY = offset * 45
          const translateZ = absOffset === 0 ? 100 : -80
          const translateX = offset * (typeof window !== 'undefined' && window.innerWidth < 640 ? 120 : 200)
          const scale = absOffset === 0 ? 1 : 0.82
          const opacity = absOffset === 0 ? 1 : absOffset === 1 ? 0.45 : 0

          return (
            <motion.div
              key={service.id}
              animate={{ rotateY, translateZ, translateX, scale, opacity }}
              transition={{ type: 'spring', stiffness: 220, damping: 28 }}
              style={{ transformStyle: 'preserve-3d', backfaceVisibility: 'hidden', position: 'absolute' }}
              className={`w-[280px] sm:w-[320px] cursor-pointer ${absOffset === 0 ? 'z-10' : 'z-0 pointer-events-none'}`}
              onClick={() => absOffset !== 0 && setActive(i)}
            >
              <div className="glass-card p-8 relative overflow-hidden" style={{ borderRadius: '2px' }}>
                <div
                  className="absolute top-0 left-0 right-0 h-px"
                  style={{ background: absOffset === 0 ? 'linear-gradient(90deg, transparent, #c9a96e, transparent)' : 'transparent' }}
                />

                <div className="text-[11px] font-semibold tracking-[0.2em] uppercase text-gold/70 mb-6">
                  Servicio {String(i + 1).padStart(2, '0')}
                </div>

                <h3 className="font-display text-4xl text-white tracking-wide mb-3">{service.name}</h3>
                <p className="text-white/50 text-[14px] leading-relaxed mb-6">{service.description}</p>

                <div className="flex items-end justify-between pt-6 border-t border-white/8">
                  <div>
                    <span className="text-[10px] tracking-[0.2em] uppercase text-white/30 block mb-1">Precio</span>
                    <span className="font-display text-3xl text-gold tracking-wide">
                      ${service.price.toLocaleString('es-AR')}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] tracking-[0.2em] uppercase text-white/30 block mb-1">Duración</span>
                    <span className="text-sm text-white/60">{service.duration}</span>
                  </div>
                </div>

                {absOffset === 0 && (
                  <a
                    href="#reservas"
                    className="btn-primary w-full mt-6 text-[11px] py-3 justify-center"
                  >
                    Reservar este servicio
                  </a>
                )}
              </div>
            </motion.div>
          )
        })}
      </div>

      <div className="flex items-center justify-center gap-6 mt-4">
        <button
          onClick={prev}
          className="w-10 h-10 border border-white/10 flex items-center justify-center text-white/60 hover:border-gold/40 hover:text-gold transition-colors"
          aria-label="Servicio anterior"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <div className="flex gap-2">
          {services.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`w-6 h-px transition-all duration-300 ${i === active ? 'bg-gold w-10' : 'bg-white/20'}`}
              aria-label={`Servicio ${i + 1}`}
            />
          ))}
        </div>

        <button
          onClick={next}
          className="w-10 h-10 border border-white/10 flex items-center justify-center text-white/60 hover:border-gold/40 hover:text-gold transition-colors"
          aria-label="Siguiente servicio"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </div>
  )
}
