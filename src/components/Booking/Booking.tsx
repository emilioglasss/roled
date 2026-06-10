'use client'
import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import BookingForm from './BookingForm'
import Cancellation from '../Cancellation/Cancellation'

type Tab = 'reservar' | 'cancelar'

export default function Booking() {
  const [tab, setTab] = useState<Tab>('reservar')
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} id="reservas" className="bg-surface section-pad" aria-labelledby="booking-title">
      <div className="container">
        <div className="grid lg:grid-cols-[1fr_2fr] gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <span className="label-tag mb-4">Turnos online</span>
            <h2 id="booking-title" className="heading-xl text-white">
              Reservá tu <span className="text-gold">turno</span>
            </h2>
            <p className="mt-4 text-white/50 text-[15px] leading-relaxed max-w-[36ch]">
              Sin llamadas, sin esperas. Elegí fecha, horario y confirmá en segundos por WhatsApp.
            </p>

            <div className="mt-8 space-y-4">
              {[
                { icon: '01', title: 'Elegí el servicio', desc: 'Corte o corte + barba' },
                { icon: '02', title: 'Seleccioná fecha y hora', desc: 'Horarios disponibles en tiempo real' },
                { icon: '03', title: 'Confirmá por WhatsApp', desc: 'El barbero te confirma al instante' },
              ].map((item) => (
                <div key={item.icon} className="flex gap-4">
                  <span className="text-gold font-display text-xl w-8 shrink-0">{item.icon}</span>
                  <div>
                    <p className="text-white text-sm font-semibold">{item.title}</p>
                    <p className="text-white/40 text-xs mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 p-4 border border-white/8 text-xs text-white/40 space-y-1">
              <p><span className="text-gold">Lunes a Viernes:</span> 09:00 — 20:00</p>
              <p><span className="text-gold">Sábado:</span> 09:00 — 14:00</p>
              <p><span className="text-white/20">Domingo:</span> Cerrado</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="flex gap-0 mb-8 border-b border-white/8">
              {(['reservar', 'cancelar'] as Tab[]).map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`px-6 py-3 text-[11px] font-semibold tracking-[0.14em] uppercase transition-all duration-200 border-b-2 -mb-px ${
                    tab === t ? 'border-gold text-gold' : 'border-transparent text-white/40 hover:text-white/60'
                  }`}
                >
                  {t === 'reservar' ? 'Reservar Turno' : 'Cancelar Turno'}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {tab === 'reservar' ? (
                <motion.div
                  key="reservar"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                >
                  <BookingForm />
                </motion.div>
              ) : (
                <motion.div
                  key="cancelar"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                >
                  <Cancellation />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
