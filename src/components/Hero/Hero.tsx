'use client'
import dynamic from 'next/dynamic'
import { motion } from 'framer-motion'
import { CONFIG } from '@/lib/config'

const AnimatedLiquidBackground = dynamic(() => import('./AnimatedLiquidBackground'), { ssr: false })

const stagger = {
  container: { animate: { transition: { staggerChildren: 0.18, delayChildren: 0.3 } } },
  item: {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
  },
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-end overflow-hidden bg-bg"
      aria-label="Portada ROLED Barbería"
    >
      <AnimatedLiquidBackground />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(to top, rgba(8,8,8,1) 0%, rgba(8,8,8,0.6) 40%, rgba(8,8,8,0.15) 80%, rgba(8,8,8,0.05) 100%)',
        }}
      />

      <div className="relative z-10 container pb-[clamp(60px,8vh,100px)] pt-32">
        <motion.div
          variants={stagger.container}
          initial="initial"
          animate="animate"
          className="max-w-4xl"
        >
          <motion.div variants={stagger.item} className="label-tag mb-6">
            Barbería premium · Reservas online
          </motion.div>

          <motion.h1 variants={stagger.item} className="display-text text-white">
            {CONFIG.heroTitle.split(' ').map((word, i) => (
              <span
                key={i}
                className={word.toUpperCase() === 'ROLED' ? 'text-gold block' : 'block'}
              >
                {word}
              </span>
            ))}
          </motion.h1>

          <motion.p
            variants={stagger.item}
            className="mt-6 text-white/70 text-[clamp(16px,1.4vw,20px)] leading-relaxed max-w-[46ch]"
          >
            {CONFIG.heroSubtitle}
          </motion.p>

          <motion.div variants={stagger.item} className="flex flex-wrap gap-4 mt-10">
            <a href="#reservas" className="btn-primary">
              Reservar Turno
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a
              href={`https://wa.me/${CONFIG.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.945C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 018.413 3.488 11.824 11.824 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 1.89.517 3.72 1.51 5.26l-.999 3.648 3.978-.607zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
              </svg>
              WhatsApp
            </a>
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-0 right-0 z-10 container flex items-end justify-between pointer-events-none">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="flex items-center gap-3"
          aria-hidden="true"
        >
          <div className="relative w-10 h-px bg-white/20 overflow-hidden">
            <span className="absolute inset-y-0 w-2/5 bg-gold animate-scroll-bar" />
          </div>
          <span className="text-[10px] font-semibold tracking-[0.22em] uppercase text-white/40">Scroll</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 0.8 }}
          className="hidden md:block"
          aria-hidden="true"
        >
          <div className="w-px h-12 bg-gradient-to-b from-transparent to-gold/30 mx-auto" />
        </motion.div>
      </div>

      <div className="absolute inset-0 pointer-events-none" aria-hidden="true"
        style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\'/%3E%3C/svg%3E")', backgroundSize: '180px', opacity: 0.025 }}
      />
    </section>
  )
}
