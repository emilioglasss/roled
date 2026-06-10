'use client'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion, AnimatePresence } from 'framer-motion'
import { format, parseISO } from 'date-fns'
import { es } from 'date-fns/locale'
import { CONFIG } from '@/lib/config'
import DatePicker from './DatePicker'
import TimePicker from './TimePicker'

const schema = z.object({
  nombre: z.string().min(2, 'Ingresá tu nombre').max(50),
  apellido: z.string().min(2, 'Ingresá tu apellido').max(50),
  servicio: z.string().min(1, 'Seleccioná un servicio'),
  fecha: z.string().min(1, 'Seleccioná una fecha'),
  hora: z.string().min(1, 'Seleccioná un horario'),
  telefono: z.string().optional(),
})

type FormData = z.infer<typeof schema>

type Step = 'service' | 'datetime' | 'details' | 'confirm'

const STEPS: Step[] = ['service', 'datetime', 'details', 'confirm']
const STEP_LABELS = ['Servicio', 'Fecha y hora', 'Tus datos', 'Confirmar']

function buildWhatsAppMessage(data: FormData): string {
  const serviceObj = CONFIG.services.find((s) => s.id === data.servicio)
  const serviceName = serviceObj?.name ?? data.servicio
  const fechaFormatted = format(parseISO(data.fecha), "EEEE d 'de' MMMM", { locale: es })

  const msg = `Hola! 👋

Quiero reservar un turno.

*Nombre:* ${data.nombre}
*Apellido:* ${data.apellido}

*Servicio:* ${serviceName}

*Fecha:* ${fechaFormatted}
*Hora:* ${data.hora}hs${data.telefono ? `\n\n*Teléfono:* ${data.telefono}` : ''}`

  return encodeURIComponent(msg)
}

export default function BookingForm() {
  const [step, setStep] = useState<Step>('service')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [reservationId, setReservationId] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { nombre: '', apellido: '', servicio: '', fecha: '', hora: '', telefono: '' },
  })

  const values = watch()
  const stepIndex = STEPS.indexOf(step)

  const canProceed = () => {
    if (step === 'service') return !!values.servicio
    if (step === 'datetime') return !!values.fecha && !!values.hora
    if (step === 'details') return !!values.nombre && !!values.apellido
    return true
  }

  const goNext = () => {
    if (!canProceed()) return
    setStep(STEPS[stepIndex + 1] as Step)
  }

  const onSubmit = async (data: FormData) => {
    setSubmitting(true)
    setError(null)

    try {
      const res = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      const json = await res.json()

      if (!res.ok) {
        setError(json.error ?? 'Error al crear la reserva')
        return
      }

      setReservationId(json.id)
      setSuccess(true)

      const waMsg = buildWhatsAppMessage(data)
      setTimeout(() => {
        window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${waMsg}`, '_blank')
      }, 600)
    } catch {
      setError('Error de conexión. Intentá de nuevo.')
    } finally {
      setSubmitting(false)
    }
  }

  if (success) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-12"
      >
        <div className="w-16 h-16 border border-gold/40 flex items-center justify-center mx-auto mb-6">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#c9a96e" strokeWidth="2" aria-hidden="true">
            <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h3 className="font-display text-3xl text-white mb-2">¡Turno reservado!</h3>
        {reservationId && (
          <p className="text-white/40 text-xs mb-4">
            ID de reserva: <span className="text-white/60 font-mono">{reservationId.slice(0, 8).toUpperCase()}</span>
          </p>
        )}
        <p className="text-white/60 text-[15px] mb-8 max-w-[40ch] mx-auto">
          Se abrió WhatsApp para confirmar tu turno. Guardá tu ID de reserva para cancelar si necesitás.
        </p>
        <button
          onClick={() => { setSuccess(false); setStep('service'); }}
          className="btn-ghost"
        >
          Hacer otra reserva
        </button>
      </motion.div>
    )
  }

  return (
    <div>
      <div className="flex items-center gap-0 mb-10">
        {STEPS.map((s, i) => (
          <div key={s} className="flex items-center gap-0 flex-1">
            <div className="flex items-center gap-2">
              <div
                className={`w-6 h-6 flex items-center justify-center text-[10px] font-bold border transition-all duration-300 ${
                  i < stepIndex
                    ? 'bg-gold border-gold text-bg'
                    : i === stepIndex
                    ? 'border-gold text-gold'
                    : 'border-white/15 text-white/30'
                }`}
              >
                {i < stepIndex ? (
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : (
                  i + 1
                )}
              </div>
              <span className={`hidden sm:block text-[10px] font-semibold tracking-[0.12em] uppercase transition-colors duration-300 ${i === stepIndex ? 'text-gold' : i < stepIndex ? 'text-white/60' : 'text-white/25'}`}>
                {STEP_LABELS[i]}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={`flex-1 h-px mx-3 transition-all duration-300 ${i < stepIndex ? 'bg-gold/40' : 'bg-white/8'}`} />
            )}
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <AnimatePresence mode="wait">
          {step === 'service' && (
            <motion.div key="service" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
              <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-white/40 mb-3">¿Qué servicio querés?</p>
              <div className="grid gap-3">
                {CONFIG.services.map((service) => (
                  <label
                    key={service.id}
                    className={`flex items-center justify-between p-5 border cursor-pointer transition-all duration-200 ${
                      values.servicio === service.id ? 'border-gold bg-gold/5' : 'border-white/8 hover:border-white/20'
                    }`}
                  >
                    <div>
                      <p className="text-white font-semibold text-[15px]">{service.name}</p>
                      <p className="text-white/40 text-xs mt-0.5">{service.description}</p>
                    </div>
                    <div className="text-right ml-4 flex-shrink-0">
                      <p className="font-display text-2xl text-gold">${service.price.toLocaleString('es-AR')}</p>
                      <p className="text-white/30 text-xs">{service.duration}</p>
                    </div>
                    <input type="radio" value={service.id} {...register('servicio')} className="sr-only" />
                  </label>
                ))}
              </div>
              {errors.servicio && <p className="text-red-400 text-xs mt-2">{errors.servicio.message}</p>}
            </motion.div>
          )}

          {step === 'datetime' && (
            <motion.div key="datetime" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }} className="space-y-8">
              <DatePicker selected={values.fecha} onChange={(d) => { setValue('fecha', d); setValue('hora', '') }} />
              {values.fecha && (
                <TimePicker date={values.fecha} selected={values.hora} onChange={(t) => setValue('hora', t)} />
              )}
              {errors.fecha && <p className="text-red-400 text-xs">{errors.fecha.message}</p>}
              {errors.hora && <p className="text-red-400 text-xs">{errors.hora.message}</p>}
            </motion.div>
          )}

          {step === 'details' && (
            <motion.div key="details" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-semibold tracking-[0.16em] uppercase text-white/40 mb-2">Nombre *</label>
                  <input {...register('nombre')} placeholder="Tu nombre" className="input-field" autoComplete="given-name" />
                  {errors.nombre && <p className="text-red-400 text-xs mt-1">{errors.nombre.message}</p>}
                </div>
                <div>
                  <label className="block text-[11px] font-semibold tracking-[0.16em] uppercase text-white/40 mb-2">Apellido *</label>
                  <input {...register('apellido')} placeholder="Tu apellido" className="input-field" autoComplete="family-name" />
                  {errors.apellido && <p className="text-red-400 text-xs mt-1">{errors.apellido.message}</p>}
                </div>
              </div>
              <div>
                <label className="block text-[11px] font-semibold tracking-[0.16em] uppercase text-white/40 mb-2">Teléfono (opcional)</label>
                <input {...register('telefono')} placeholder="Tu número de WhatsApp" className="input-field" type="tel" autoComplete="tel" />
              </div>
            </motion.div>
          )}

          {step === 'confirm' && (
            <motion.div key="confirm" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
              <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-white/40 mb-4">Revisá tu reserva</p>
              <div className="glass-card p-6 space-y-3">
                {[
                  { label: 'Nombre', value: `${values.nombre} ${values.apellido}` },
                  { label: 'Servicio', value: CONFIG.services.find(s => s.id === values.servicio)?.name ?? values.servicio },
                  { label: 'Fecha', value: values.fecha ? format(parseISO(values.fecha), "EEEE d 'de' MMMM", { locale: es }) : '' },
                  { label: 'Hora', value: values.hora ? `${values.hora}hs` : '' },
                  values.telefono ? { label: 'Teléfono', value: values.telefono } : null,
                ].filter(Boolean).map((item) => (
                  <div key={item!.label} className="flex justify-between py-2 border-b border-white/5 last:border-0">
                    <span className="text-white/40 text-sm">{item!.label}</span>
                    <span className="text-white text-sm font-medium capitalize">{item!.value}</span>
                  </div>
                ))}
              </div>
              <p className="text-white/40 text-xs mt-4">
                Al confirmar se abrirá WhatsApp para finalizar la reserva con el barbero.
              </p>
              {error && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-red-400 text-sm mt-3 p-3 bg-red-500/10 border border-red-500/20"
                >
                  {error}
                </motion.p>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/5">
          {stepIndex > 0 ? (
            <button
              type="button"
              onClick={() => setStep(STEPS[stepIndex - 1] as Step)}
              className="btn-ghost text-[11px] py-2.5 px-5"
            >
              Volver
            </button>
          ) : (
            <div />
          )}

          {step === 'confirm' ? (
            <button
              type="submit"
              disabled={submitting}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? (
                <>
                  <span className="w-4 h-4 border border-bg/40 border-t-bg rounded-full animate-spin" />
                  Reservando...
                </>
              ) : (
                <>
                  Confirmar y abrir WhatsApp
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.945C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 018.413 3.488 11.824 11.824 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 1.89.517 3.72 1.51 5.26l-.999 3.648 3.978-.607z" />
                  </svg>
                </>
              )}
            </button>
          ) : (
            <button
              type="button"
              onClick={goNext}
              disabled={!canProceed()}
              className="btn-primary disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Continuar
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          )}
        </div>
      </form>
    </div>
  )
}
