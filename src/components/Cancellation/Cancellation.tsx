'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { format, parseISO, differenceInHours, differenceInMinutes } from 'date-fns'
import { es } from 'date-fns/locale'
import { CONFIG } from '@/lib/config'
import { supabase } from '@/lib/supabase'
import type { Reservation } from '@/types'

type State = 'idle' | 'loading' | 'found' | 'error' | 'cancelled' | 'blocked'

export default function Cancellation() {
  const [reservationId, setReservationId] = useState('')
  const [state, setState] = useState<State>('idle')
  const [reservation, setReservation] = useState<Reservation | null>(null)
  const [message, setMessage] = useState('')
  const [cancelling, setCancelling] = useState(false)

  const lookup = async () => {
    if (!reservationId.trim()) return
    setState('loading')

    const { data, error } = await supabase
      .from('reservations')
      .select('*')
      .eq('id', reservationId.trim())
      .single()

    if (error || !data) {
      setState('error')
      setMessage('No encontramos ninguna reserva con ese ID. Verificá el código y reintentá.')
      return
    }

    if (data.estado === 'cancelada') {
      setState('error')
      setMessage('Esta reserva ya fue cancelada.')
      return
    }

    const appointmentDT = parseISO(`${data.fecha}T${data.hora}`)
    const hoursLeft = differenceInHours(appointmentDT, new Date())

    if (hoursLeft < CONFIG.cancellationBufferHours) {
      const minsLeft = differenceInMinutes(appointmentDT, new Date())
      setState('blocked')
      setReservation(data as Reservation)
      if (minsLeft < 0) {
        setMessage('Este turno ya pasó.')
      } else {
        setMessage(`Solo quedan ${minsLeft} minutos para tu turno. No es posible cancelar con menos de ${CONFIG.cancellationBufferHours} horas de anticipación.`)
      }
      return
    }

    setReservation(data as Reservation)
    setState('found')
  }

  const cancel = async () => {
    if (!reservation) return
    setCancelling(true)

    try {
      const res = await fetch('/api/reservations', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: reservation.id, action: 'cancel' }),
      })
      const json = await res.json()

      if (!res.ok) {
        if (json.canCancel === false) {
          setState('blocked')
          setMessage(json.error)
        } else {
          setState('error')
          setMessage(json.error)
        }
        return
      }

      setState('cancelled')
    } finally {
      setCancelling(false)
    }
  }

  const reset = () => {
    setReservationId('')
    setState('idle')
    setReservation(null)
    setMessage('')
  }

  return (
    <div>
      <p className="text-white/50 text-[14px] leading-relaxed mb-6">
        Ingresá el ID de tu reserva (lo recibiste en el mensaje de WhatsApp) para cancelarla.
        <br />
        <span className="text-gold/60">Podés cancelar hasta {CONFIG.cancellationBufferHours} horas antes del turno.</span>
      </p>

      <AnimatePresence mode="wait">
        {state === 'idle' || state === 'loading' ? (
          <motion.div key="input" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="flex gap-3">
              <input
                value={reservationId}
                onChange={(e) => setReservationId(e.target.value)}
                placeholder="ID de reserva (ej: A1B2C3D4)"
                className="input-field flex-1 font-mono uppercase"
                maxLength={36}
                onKeyDown={(e) => e.key === 'Enter' && lookup()}
              />
              <button
                onClick={lookup}
                disabled={!reservationId.trim() || state === 'loading'}
                className="btn-ghost whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {state === 'loading' ? (
                  <span className="w-4 h-4 border border-white/40 border-t-white rounded-full animate-spin" />
                ) : (
                  'Buscar'
                )}
              </button>
            </div>
          </motion.div>
        ) : state === 'error' ? (
          <motion.div key="error" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-5 border border-red-500/20 bg-red-500/8">
            <p className="text-red-400 text-sm mb-3">{message}</p>
            <button onClick={reset} className="text-[11px] font-semibold tracking-[0.12em] uppercase text-white/40 hover:text-white transition-colors">
              Intentar de nuevo
            </button>
          </motion.div>
        ) : state === 'blocked' ? (
          <motion.div key="blocked" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-5 border border-gold/20 bg-gold/5">
            {reservation && (
              <p className="text-white/70 text-sm mb-2">
                <strong>{reservation.nombre} {reservation.apellido}</strong> — {reservation.servicio}
                {' '}/{' '}{format(parseISO(`${reservation.fecha}T${reservation.hora}`), "EEEE d/M", { locale: es })} a las {reservation.hora.slice(0, 5)}hs
              </p>
            )}
            <p className="text-gold/80 text-sm mb-3">{message}</p>
            <a
              href={`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(`Hola, necesito cancelar mi turno ID: ${reservation?.id?.slice(0, 8).toUpperCase() ?? ''}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost text-[11px] py-2 px-4 inline-flex"
            >
              Contactar por WhatsApp
            </a>
          </motion.div>
        ) : state === 'found' && reservation ? (
          <motion.div key="found" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <div className="glass-card p-5 mb-5 space-y-2">
              <div className="flex justify-between py-1.5 border-b border-white/5">
                <span className="text-white/40 text-sm">Titular</span>
                <span className="text-white text-sm">{reservation.nombre} {reservation.apellido}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-white/5">
                <span className="text-white/40 text-sm">Servicio</span>
                <span className="text-white text-sm">{reservation.servicio}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-white/5">
                <span className="text-white/40 text-sm">Fecha</span>
                <span className="text-white text-sm capitalize">
                  {format(parseISO(`${reservation.fecha}T${reservation.hora}`), "EEEE d 'de' MMMM", { locale: es })}
                </span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-white/40 text-sm">Hora</span>
                <span className="text-white text-sm">{reservation.hora.slice(0, 5)}hs</span>
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={cancel}
                disabled={cancelling}
                className="btn-primary bg-red-500/80 border-red-500/80 hover:bg-transparent hover:text-red-400 hover:border-red-500/80 disabled:opacity-50"
              >
                {cancelling ? (
                  <span className="w-4 h-4 border border-white/40 border-t-white rounded-full animate-spin" />
                ) : (
                  'Confirmar cancelación'
                )}
              </button>
              <button onClick={reset} className="btn-ghost text-[11px]">
                No cancelar
              </button>
            </div>
          </motion.div>
        ) : state === 'cancelled' ? (
          <motion.div key="cancelled" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-center py-8">
            <div className="w-12 h-12 border border-gold/40 flex items-center justify-center mx-auto mb-4">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#c9a96e" strokeWidth="2">
                <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <p className="text-white text-lg font-semibold mb-1">Turno cancelado</p>
            <p className="text-white/40 text-sm mb-6">Tu turno fue cancelado exitosamente.</p>
            <button onClick={reset} className="btn-ghost text-[11px]">Volver</button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
