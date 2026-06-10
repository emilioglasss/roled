'use client'
import { useState, useEffect, useCallback } from 'react'
import { format, parseISO, isToday, isTomorrow, addDays } from 'date-fns'
import { es } from 'date-fns/locale'
import type { Reservation } from '@/types'
import { CONFIG } from '@/lib/config'
import { supabase } from '@/lib/supabase'

const ADMIN_PASS = process.env.NEXT_PUBLIC_ADMIN_PASSWORD ?? 'roled2024'
const SESSION_KEY = 'roled_admin_auth'

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    pendiente: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
    confirmada: 'bg-green-500/10 text-green-400 border-green-500/20',
    cancelada: 'bg-red-500/10 text-red-400 border-red-500/20',
  }
  return (
    <span className={`inline-block px-2 py-0.5 text-[10px] font-semibold tracking-[0.1em] uppercase border ${map[status] ?? ''}`}>
      {status}
    </span>
  )
}

function LoginScreen({ onLogin }: { onLogin: () => void }) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState(false)

  const submit = () => {
    if (password === ADMIN_PASS) {
      sessionStorage.setItem(SESSION_KEY, '1')
      onLogin()
    } else {
      setError(true)
      setTimeout(() => setError(false), 2000)
    }
  }

  return (
    <div className="min-h-screen bg-[#080808] flex items-center justify-center p-6">
      <div className="w-full max-w-sm">
        <div className="flex items-center gap-3 mb-10 justify-center">
          <div className="w-8 h-8 flex items-center justify-center border border-[#c9a96e]/40">
            <span className="font-bold text-[#c9a96e] text-lg leading-none" style={{ fontFamily: 'Impact, sans-serif' }}>R</span>
          </div>
          <div>
            <p className="text-white text-sm font-bold tracking-widest uppercase">ROLED Barbería</p>
            <p className="text-[#c9a96e]/60 text-[9px] tracking-[0.3em] uppercase">Panel Admin</p>
          </div>
        </div>

        <div className="border border-white/8 p-8">
          <p className="text-white/60 text-sm mb-6 text-center">Ingresá la contraseña para acceder</p>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && submit()}
            placeholder="Contraseña"
            className="w-full bg-white/4 border border-white/10 p-3 text-white placeholder:text-white/30 outline-none focus:border-[#c9a96e] transition-colors font-mono text-center text-lg tracking-widest mb-4"
            autoFocus
          />
          {error && <p className="text-red-400 text-xs text-center mb-3">Contraseña incorrecta</p>}
          <button
            onClick={submit}
            className="w-full py-3 bg-[#c9a96e] text-[#080808] text-[11px] font-bold tracking-[0.16em] uppercase hover:opacity-90 transition-opacity"
          >
            Ingresar
          </button>
        </div>
      </div>
    </div>
  )
}

export default function AdminPage() {
  const [authed, setAuthed] = useState(false)
  const [reservations, setReservations] = useState<Reservation[]>([])
  const [loading, setLoading] = useState(false)
  const [filterDate, setFilterDate] = useState(format(new Date(), 'yyyy-MM-dd'))
  const [filterStatus, setFilterStatus] = useState<string>('todas')
  const [cancelling, setCancelling] = useState<string | null>(null)
  const [confirming, setConfirming] = useState<string | null>(null)

  useEffect(() => {
    if (typeof window !== 'undefined' && sessionStorage.getItem(SESSION_KEY) === '1') {
      setAuthed(true)
    }
  }, [])

  const fetchReservations = useCallback(async () => {
    setLoading(true)
    const today = new Date()
    const from = filterDate || format(today, 'yyyy-MM-dd')
    const to = format(addDays(parseISO(from), 6), 'yyyy-MM-dd')

    let query = supabase
      .from('reservations')
      .select('*')
      .gte('fecha', from)
      .lte('fecha', to)
      .order('fecha', { ascending: true })
      .order('hora', { ascending: true })

    if (filterStatus !== 'todas') {
      query = query.eq('estado', filterStatus)
    }

    const { data } = await query
    setReservations((data as Reservation[]) ?? [])
    setLoading(false)
  }, [filterDate, filterStatus])

  useEffect(() => {
    if (authed) fetchReservations()
  }, [authed, fetchReservations])

  const updateStatus = async (id: string, action: 'cancel' | 'confirm') => {
    if (action === 'cancel') setCancelling(id)
    else setConfirming(id)

    await fetch('/api/reservations', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, action }),
    })

    setCancelling(null)
    setConfirming(null)
    fetchReservations()
  }

  const todayReservations = reservations.filter((r) => r.fecha === format(new Date(), 'yyyy-MM-dd') && r.estado !== 'cancelada')
  const pendingCount = reservations.filter((r) => r.estado === 'pendiente').length
  const cancelledCount = reservations.filter((r) => r.estado === 'cancelada').length

  const logout = () => {
    sessionStorage.removeItem(SESSION_KEY)
    setAuthed(false)
  }

  if (!authed) return <LoginScreen onLogin={() => setAuthed(true)} />

  return (
    <div className="min-h-screen bg-[#080808] text-white">
      <header className="bg-[#111] border-b border-white/5 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-[#c9a96e] font-bold" style={{ fontFamily: 'Impact, sans-serif', fontSize: '20px', letterSpacing: '0.05em' }}>ROLED</span>
          <span className="text-white/30 text-xs tracking-[0.2em] uppercase">Panel Admin</span>
        </div>
        <button onClick={logout} className="text-[11px] text-white/30 hover:text-white/60 transition-colors tracking-[0.1em] uppercase">
          Cerrar sesión
        </button>
      </header>

      <main className="p-6 max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          {[
            { label: 'Hoy', value: todayReservations.length, color: 'text-[#c9a96e]' },
            { label: 'Pendientes', value: pendingCount, color: 'text-yellow-400' },
            { label: 'Cancelados', value: cancelledCount, color: 'text-red-400' },
            { label: 'Total período', value: reservations.length, color: 'text-white' },
          ].map((stat) => (
            <div key={stat.label} className="border border-white/8 p-4 bg-[#111]">
              <p className="text-white/40 text-[10px] font-semibold tracking-[0.14em] uppercase mb-1">{stat.label}</p>
              <p className={`font-bold text-3xl ${stat.color}`} style={{ fontFamily: 'Impact, sans-serif' }}>{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-3 mb-6 items-end">
          <div>
            <label className="block text-[10px] font-semibold tracking-[0.14em] uppercase text-white/40 mb-1.5">Desde</label>
            <input
              type="date"
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
              className="bg-[#111] border border-white/10 px-3 py-2 text-white text-sm outline-none focus:border-[#c9a96e] transition-colors"
            />
          </div>
          <div>
            <label className="block text-[10px] font-semibold tracking-[0.14em] uppercase text-white/40 mb-1.5">Estado</label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="bg-[#111] border border-white/10 px-3 py-2 text-white text-sm outline-none focus:border-[#c9a96e] transition-colors"
            >
              <option value="todas">Todas</option>
              <option value="pendiente">Pendiente</option>
              <option value="confirmada">Confirmada</option>
              <option value="cancelada">Cancelada</option>
            </select>
          </div>
          <button
            onClick={fetchReservations}
            className="px-4 py-2 bg-[#c9a96e] text-[#080808] text-[11px] font-bold tracking-[0.12em] uppercase hover:opacity-90 transition-opacity"
          >
            {loading ? '...' : 'Actualizar'}
          </button>
        </div>

        <div className="border border-white/8 overflow-hidden">
          {loading ? (
            <div className="flex items-center justify-center py-16 text-white/30">
              <div className="w-5 h-5 border border-[#c9a96e]/40 border-t-[#c9a96e] rounded-full animate-spin mr-3" />
              Cargando reservas...
            </div>
          ) : reservations.length === 0 ? (
            <div className="py-16 text-center text-white/30 text-sm">
              No hay reservas para los filtros seleccionados
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/8 bg-white/2">
                    {['Nombre', 'Servicio', 'Fecha', 'Hora', 'Estado', 'ID', 'Acciones'].map((h) => (
                      <th key={h} className="text-left px-4 py-3 text-[10px] font-semibold tracking-[0.14em] uppercase text-white/30">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {reservations.map((r) => {
                    const fechaDate = parseISO(r.fecha)
                    const isHighlight = isToday(fechaDate)
                    const isTom = isTomorrow(fechaDate)
                    return (
                      <tr
                        key={r.id}
                        className={`border-b border-white/5 transition-colors hover:bg-white/2 ${isHighlight ? 'bg-[#c9a96e]/3' : ''}`}
                      >
                        <td className="px-4 py-3">
                          <p className="font-medium text-white">{r.nombre} {r.apellido}</p>
                          {r.telefono && <p className="text-white/30 text-xs">{r.telefono}</p>}
                        </td>
                        <td className="px-4 py-3 text-white/60">{r.servicio}</td>
                        <td className="px-4 py-3">
                          <span className="text-white/80">
                            {format(fechaDate, "d MMM", { locale: es })}
                          </span>
                          {isHighlight && <span className="ml-2 text-[10px] text-[#c9a96e] font-semibold">HOY</span>}
                          {isTom && <span className="ml-2 text-[10px] text-white/40 font-semibold">MAÑ</span>}
                        </td>
                        <td className="px-4 py-3 text-white/80 font-mono">{r.hora.slice(0, 5)}</td>
                        <td className="px-4 py-3"><StatusBadge status={r.estado} /></td>
                        <td className="px-4 py-3">
                          <span className="font-mono text-white/25 text-[11px]">{r.id.slice(0, 8).toUpperCase()}</span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex gap-2">
                            {r.estado !== 'confirmada' && r.estado !== 'cancelada' && (
                              <button
                                onClick={() => updateStatus(r.id, 'confirm')}
                                disabled={!!confirming}
                                className="px-2.5 py-1 text-[10px] font-semibold tracking-wide uppercase bg-green-500/10 border border-green-500/20 text-green-400 hover:bg-green-500/20 transition-colors disabled:opacity-40"
                              >
                                {confirming === r.id ? '...' : 'Confirmar'}
                              </button>
                            )}
                            {r.estado !== 'cancelada' && (
                              <button
                                onClick={() => updateStatus(r.id, 'cancel')}
                                disabled={!!cancelling}
                                className="px-2.5 py-1 text-[10px] font-semibold tracking-wide uppercase bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 transition-colors disabled:opacity-40"
                              >
                                {cancelling === r.id ? '...' : 'Cancelar'}
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="mt-6 p-4 border border-white/5 text-xs text-white/20 space-y-1">
          <p><span className="text-[#c9a96e]/60">Lunes a Viernes:</span> 09:00 — 20:00 &nbsp;|&nbsp; <span className="text-[#c9a96e]/60">Sábado:</span> 09:00 — 14:00 &nbsp;|&nbsp; <span className="text-white/15">Domingo:</span> Cerrado</p>
          <p>Configuración centralizada en <code className="text-white/30">src/lib/config.ts</code> — horarios, precios y número de WhatsApp</p>
        </div>
      </main>
    </div>
  )
}
