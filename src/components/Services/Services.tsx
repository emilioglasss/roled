'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import dynamic from 'next/dynamic'

const Carousel3D = dynamic(() => import('./Carousel3D'), { ssr: false })

export default function Services() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} id="servicios" className="bg-surface section-pad overflow-hidden" aria-labelledby="services-title">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="label-tag justify-center mb-4">Lo que ofrecemos</span>
          <h2 id="services-title" className="heading-xl text-white">
            Nuestros <span className="text-gold">Servicios</span>
          </h2>
          <p className="mt-4 text-white/50 max-w-[40ch] mx-auto text-[15px]">
            Arrastrá o navegá para explorar. Precio en pesos argentinos.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Carousel3D />
        </motion.div>
      </div>
    </section>
  )
}
