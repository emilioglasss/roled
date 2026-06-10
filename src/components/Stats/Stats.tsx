'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { CONFIG } from '@/lib/config'

const icons = {
  user: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  calendar: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <rect x="3" y="4" width="18" height="18" rx="0" />
      <path d="M16 2v4M8 2v4M3 10h18" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  clock: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  star: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
}

export default function Stats() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="bg-surface border-y border-white/5" aria-label="Por qué elegir ROLED">
      <div className="container section-pad">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 0.61, 0.36, 1] }}
          className="text-center mb-12"
        >
          <span className="label-tag justify-center mb-4">Por qué elegirnos</span>
          <h2 className="heading-xl text-white">¿Por qué elegir <span className="text-gold">ROLED</span>?</h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5">
          {CONFIG.stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * i, ease: [0.22, 0.61, 0.36, 1] }}
              className="group bg-bg p-8 flex flex-col items-center text-center gap-4 hover:bg-surface-2 transition-colors duration-300"
            >
              <div className="w-12 h-12 border border-white/10 flex items-center justify-center text-gold group-hover:border-gold/40 transition-colors duration-300">
                {icons[stat.icon as keyof typeof icons]}
              </div>
              <div className="flex items-center gap-2">
                <span className="w-4 h-px bg-gold/60" />
                <span className="text-sm font-medium text-white/80 leading-tight">{stat.label}</span>
                <span className="w-4 h-px bg-gold/60" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
