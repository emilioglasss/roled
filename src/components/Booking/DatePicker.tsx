'use client'
import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { addDays, format, isToday, getDay } from 'date-fns'
import { es } from 'date-fns/locale'
import { CONFIG } from '@/lib/config'

interface Props {
  selected: string
  onChange: (date: string) => void
}

function isDayOpen(dayOfWeek: number): boolean {
  const { weekdays, saturday, sunday } = CONFIG.schedule
  if (sunday === null && dayOfWeek === 0) return false
  if (saturday && saturday.days.includes(dayOfWeek)) return true
  if (weekdays.days.includes(dayOfWeek)) return true
  return false
}

export default function DatePicker({ selected, onChange }: Props) {
  const days = useMemo(() => {
    const result: Date[] = []
    let cursor = new Date()
    let count = 0
    while (result.length < CONFIG.bookingWindowDays && count < 30) {
      const dayOfWeek = getDay(cursor)
      if (isDayOpen(dayOfWeek)) {
        result.push(new Date(cursor))
      }
      cursor = addDays(cursor, 1)
      count++
    }
    return result
  }, [])

  return (
    <div>
      <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-white/40 mb-3">
        Seleccioná una fecha
      </p>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-2">
        {days.map((day, i) => {
          const dateStr = format(day, 'yyyy-MM-dd')
          const isSelected = dateStr === selected
          const today = isToday(day)

          return (
            <motion.button
              key={dateStr}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.04 * i, duration: 0.3 }}
              onClick={() => onChange(dateStr)}
              className={`relative py-3 px-2 border text-center transition-all duration-200 ${
                isSelected
                  ? 'border-gold bg-gold/10 text-gold'
                  : 'border-white/8 hover:border-white/20 text-white/70 hover:text-white'
              }`}
              aria-label={format(day, 'EEEE d \'de\' MMMM', { locale: es })}
              aria-pressed={isSelected}
            >
              <span className="block text-[10px] font-semibold tracking-[0.12em] uppercase text-inherit opacity-60">
                {format(day, 'EEE', { locale: es })}
              </span>
              <span className="block text-xl font-display tracking-wide mt-0.5">
                {format(day, 'd')}
              </span>
              {today && (
                <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-gold rounded-full" aria-hidden="true" />
              )}
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
