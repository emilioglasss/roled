'use client'
import { useEffect, useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { parseISO, getDay, isBefore, addMinutes, format } from 'date-fns'
import { CONFIG } from '@/lib/config'
import type { TimeSlot } from '@/types'

interface Props {
  date: string
  selected: string
  onChange: (time: string) => void
}

function getScheduleForDay(dayOfWeek: number) {
  const { weekdays, saturday } = CONFIG.schedule
  if (weekdays.days.includes(dayOfWeek)) return weekdays
  if (saturday && saturday.days.includes(dayOfWeek)) return saturday
  return null
}

function generateSlots(date: string): string[] {
  const dayOfWeek = getDay(parseISO(date))
  const schedule = getScheduleForDay(dayOfWeek)
  if (!schedule) return []

  const slots: string[] = []
  const now = new Date()
  let current = new Date(`${date}T${String(schedule.open).padStart(2, '0')}:00:00`)
  const end = new Date(`${date}T${String(schedule.close).padStart(2, '0')}:00:00`)

  while (isBefore(current, end)) {
    const slotTime = format(current, 'HH:mm')
    if (!isBefore(current, addMinutes(now, 30))) {
      slots.push(slotTime)
    }
    current = addMinutes(current, CONFIG.slotIntervalMinutes)
  }

  return slots
}

export default function TimePicker({ date, selected, onChange }: Props) {
  const [bookedSlots, setBookedSlots] = useState<string[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!date) return
    setLoading(true)
    setBookedSlots([])

    fetch(`/api/reservations?fecha=${date}`)
      .then((r) => r.json())
      .then((data) => setBookedSlots(data.bookedSlots ?? []))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [date])

  const slots: TimeSlot[] = useMemo(() => {
    if (!date) return []
    const allSlots = generateSlots(date)
    return allSlots.map((time) => ({
      time,
      label: time,
      available: !bookedSlots.includes(time),
    }))
  }, [date, bookedSlots])

  if (!date) return null

  if (loading) {
    return (
      <div className="flex items-center gap-2 py-6 text-white/40">
        <div className="w-4 h-4 border border-gold/40 border-t-gold rounded-full animate-spin" />
        <span className="text-[13px]">Consultando disponibilidad...</span>
      </div>
    )
  }

  if (slots.length === 0) {
    return (
      <div className="py-6 text-white/40 text-[14px]">
        No hay turnos disponibles para este día.
      </div>
    )
  }

  const available = slots.filter((s) => s.available)

  if (available.length === 0) {
    return (
      <div className="py-6 text-white/40 text-[14px]">
        Todos los turnos de este día están reservados.
      </div>
    )
  }

  return (
    <div>
      <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-white/40 mb-3">
        Elegí un horario — {available.length} disponible{available.length !== 1 ? 's' : ''}
      </p>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
        {slots.map((slot, i) => {
          const isSelected = slot.time === selected
          return (
            <motion.button
              key={slot.time}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: slot.available ? 1 : 0.3, scale: 1 }}
              transition={{ delay: 0.03 * i, duration: 0.25 }}
              disabled={!slot.available}
              onClick={() => slot.available && onChange(slot.time)}
              className={`py-3 border text-sm font-medium transition-all duration-200 ${
                isSelected
                  ? 'border-gold bg-gold/10 text-gold'
                  : slot.available
                  ? 'border-white/8 hover:border-white/20 text-white/70 hover:text-white cursor-pointer'
                  : 'border-white/5 text-white/20 cursor-not-allowed line-through'
              }`}
              aria-label={`${slot.time} ${!slot.available ? '— no disponible' : ''}`}
              aria-pressed={isSelected}
            >
              {slot.label}
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
