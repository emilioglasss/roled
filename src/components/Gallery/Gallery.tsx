'use client'
import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'
import { CONFIG } from '@/lib/config'
import GalleryModal from './GalleryModal'
import type { GalleryItem } from '@/types'

function ImageWithFallback({ src, alt, label, className, sizes, loading }: {
  src: string; alt: string; label: string; className?: string; sizes?: string; loading?: 'eager' | 'lazy'
}) {
  const [error, setError] = useState(false)
  if (error) {
    return (
      <div className="absolute inset-0 bg-[#1a1a1a] flex flex-col items-center justify-center gap-2">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="rgba(201,169,110,0.3)" strokeWidth="1.5" aria-hidden="true">
          <path d="M17 3a2.828 2.828 0 114 4L7.5 20.5 2 22l1.5-5.5L17 3z" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <span className="text-[10px] tracking-[0.14em] uppercase text-gold/30">{label}</span>
      </div>
    )
  }
  return (
    <Image
      src={src}
      alt={alt}
      fill
      className={className}
      sizes={sizes}
      loading={loading}
      onError={() => setError(true)}
    />
  )
}

export default function Gallery() {
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const items = CONFIG.gallery

  const activeIndex = items.findIndex((i) => i.id === activeItem?.id)
  const handlePrev = () => setActiveItem(items[(activeIndex - 1 + items.length) % items.length])
  const handleNext = () => setActiveItem(items[(activeIndex + 1) % items.length])

  return (
    <section ref={ref} id="galeria" className="bg-bg section-pad" aria-labelledby="gallery-title">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <span className="label-tag mb-4">Nuestro trabajo</span>
          <h2 id="gallery-title" className="heading-xl text-white">
            Galería de <span className="text-gold">Cortes</span>
          </h2>
          <p className="mt-4 text-white/50 max-w-[48ch] text-[15px]">
            Cada corte es una expresión de estilo personalizado. Estos son algunos de nuestros trabajos.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {items.map((item, i) => {
            const isFeature = i === 0
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.08 * i, ease: [0.22, 0.61, 0.36, 1] }}
                className={`group relative overflow-hidden cursor-pointer bg-surface-2 ${isFeature ? 'md:row-span-2' : ''}`}
                style={{ aspectRatio: isFeature ? '3/4' : '4/5' }}
                onClick={() => setActiveItem(item)}
              >
                <ImageWithFallback
                  src={item.src}
                  alt={item.alt}
                  label={item.label}
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes={isFeature ? '(max-width: 768px) 50vw, 33vw' : '(max-width: 768px) 50vw, 22vw'}
                  loading={i < 2 ? 'eager' : 'lazy'}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-end p-5">
                  <div>
                    <p className="font-display text-xl text-white tracking-wide">{item.label}</p>
                    <p className="text-[11px] tracking-[0.16em] uppercase text-gold/80 mt-1">Ver detalle</p>
                  </div>
                </div>
                <div className="absolute inset-0 border border-transparent group-hover:border-white/10 transition-colors duration-300 pointer-events-none" />
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-8 text-center"
        >
          <a
            href={CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost inline-flex items-center gap-2"
          >
            Ver más en Instagram
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </motion.div>
      </div>

      <GalleryModal
        item={activeItem}
        onClose={() => setActiveItem(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  )
}
