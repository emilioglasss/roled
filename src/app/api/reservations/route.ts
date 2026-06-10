import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { CONFIG } from '@/lib/config'
import { parseISO, differenceInHours } from 'date-fns'

export async function GET(req: NextRequest) {
  const fecha = req.nextUrl.searchParams.get('fecha')

  if (!fecha) {
    return NextResponse.json({ error: 'fecha requerida' }, { status: 400 })
  }

  const { data, error } = await supabase
    .from('reservations')
    .select('hora')
    .eq('fecha', fecha)
    .neq('estado', 'cancelada')

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  const bookedSlots = data.map((r) => r.hora.substring(0, 5))
  return NextResponse.json({ bookedSlots })
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  const { nombre, apellido, servicio, fecha, hora, telefono } = body

  if (!nombre || !apellido || !servicio || !fecha || !hora) {
    return NextResponse.json({ error: 'Todos los campos son requeridos' }, { status: 400 })
  }

  const { count, error: checkError } = await supabase
    .from('reservations')
    .select('id', { count: 'exact', head: true })
    .eq('fecha', fecha)
    .eq('hora', hora + ':00')
    .neq('estado', 'cancelada')

  if (checkError) {
    return NextResponse.json({ error: checkError.message }, { status: 500 })
  }

  if (count && count > 0) {
    return NextResponse.json({ error: 'Este horario ya fue reservado. Elegí otro turno.' }, { status: 409 })
  }

  const { data, error } = await supabase
    .from('reservations')
    .insert({ nombre, apellido, servicio, fecha, hora: hora + ':00', telefono: telefono || null, estado: 'pendiente' })
    .select('id')
    .single()

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ id: data.id }, { status: 201 })
}

export async function PATCH(req: NextRequest) {
  const body = await req.json()
  const { id, action } = body

  if (!id) {
    return NextResponse.json({ error: 'ID de reserva requerido' }, { status: 400 })
  }

  const { data: reservation, error: fetchError } = await supabase
    .from('reservations')
    .select('*')
    .eq('id', id)
    .single()

  if (fetchError || !reservation) {
    return NextResponse.json({ error: 'Reserva no encontrada' }, { status: 404 })
  }

  if (reservation.estado === 'cancelada') {
    return NextResponse.json({ error: 'Esta reserva ya fue cancelada' }, { status: 400 })
  }

  if (action === 'cancel') {
    const appointmentDateTime = parseISO(`${reservation.fecha}T${reservation.hora}`)
    const hoursUntil = differenceInHours(appointmentDateTime, new Date())

    if (hoursUntil < CONFIG.cancellationBufferHours) {
      return NextResponse.json(
        {
          error: `No podés cancelar con menos de ${CONFIG.cancellationBufferHours} horas de anticipación. Contactanos por WhatsApp.`,
          canCancel: false,
        },
        { status: 400 }
      )
    }

    const { error } = await supabase
      .from('reservations')
      .update({ estado: 'cancelada', cancelled_at: new Date().toISOString(), updated_at: new Date().toISOString() })
      .eq('id', id)

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ success: true, message: 'Turno cancelado exitosamente' })
  }

  if (action === 'confirm') {
    const { error } = await supabase
      .from('reservations')
      .update({ estado: 'confirmada', updated_at: new Date().toISOString() })
      .eq('id', id)

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ success: true })
  }

  return NextResponse.json({ error: 'Acción no reconocida' }, { status: 400 })
}
