'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { CONFIG } from '@/lib/config'

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} estrellas`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="13" height="13" viewBox="0 0 24 24" fill={i < count ? '#c9a96e' : 'none'} stroke="#c9a96e" strokeWidth="1.5" aria-hidden="true">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="bg-bg section-pad" aria-labelledby="testimonials-title">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <span className="label-tag mb-4">Lo que dicen</span>
          <h2 id="testimonials-title" className="heading-xl text-white">
            Clientes que <span className="text-gold">confían</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CONFIG.testimonials.map((t, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.08 * i, ease: [0.22, 0.61, 0.36, 1] }}
              className="glass-card p-6 relative overflow-hidden group hover:border-gold/20 transition-colors duration-300"
            >
              <div
                className="absolute top-0 left-0 w-full h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: 'linear-gradient(90deg, transparent, #c9a96e40, transparent)' }}
              />
              <div className="mb-4">
                <StarRating count={t.stars} />
              </div>
              <p className="text-white/70 text-[15px] leading-relaxed mb-6 italic">"{t.comment}"</p>
              <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                <div className="w-8 h-8 bg-gold/10 border border-gold/20 flex items-center justify-center">
                  <span className="text-gold text-xs font-bold">{t.name[0]}</span>
                </div>
                <span className="text-white/80 text-sm font-semibold">{t.name}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
