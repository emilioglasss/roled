'use client'
import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { CONFIG } from '@/lib/config'

function FAQItem({ question, answer, open, onToggle }: { question: string; answer: string; open: boolean; onToggle: () => void }) {
  return (
    <div className={`border-b border-white/8 transition-colors duration-200 ${open ? 'border-gold/20' : ''}`}>
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-5 text-left gap-4"
        aria-expanded={open}
      >
        <span className={`text-[15px] font-medium transition-colors duration-200 ${open ? 'text-gold' : 'text-white/80'}`}>
          {question}
        </span>
        <span
          className={`shrink-0 w-6 h-6 border flex items-center justify-center transition-all duration-300 ${
            open ? 'border-gold text-gold rotate-45' : 'border-white/20 text-white/40'
          }`}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M12 5v14M5 12h14" strokeLinecap="round" />
          </svg>
        </span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 0.61, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-white/50 text-[14px] leading-relaxed max-w-[60ch]">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="bg-surface section-pad" aria-labelledby="faq-title">
      <div className="container">
        <div className="grid lg:grid-cols-[1fr_1.6fr] gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <span className="label-tag mb-4">FAQ</span>
            <h2 id="faq-title" className="heading-xl text-white">
              Preguntas <span className="text-gold">frecuentes</span>
            </h2>
            <p className="mt-4 text-white/40 text-[14px] leading-relaxed">
              Todo lo que necesitás saber antes de reservar tu turno.
            </p>
            <a
              href={`https://wa.me/${CONFIG.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost mt-8 inline-flex text-[11px]"
            >
              ¿Otra pregunta? WhatsApp
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            {CONFIG.faq.map((item, i) => (
              <FAQItem
                key={i}
                question={item.q}
                answer={item.a}
                open={open === i}
                onToggle={() => setOpen(open === i ? null : i)}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
