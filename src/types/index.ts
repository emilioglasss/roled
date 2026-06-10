export type ReservationStatus = 'pendiente' | 'confirmada' | 'cancelada'

export interface Reservation {
  id: string
  nombre: string
  apellido: string
  servicio: string
  fecha: string
  hora: string
  telefono?: string
  notes?: string
  estado: ReservationStatus
  created_at: string
  cancelled_at?: string
  updated_at?: string
}

export interface BookingFormData {
  nombre: string
  apellido: string
  servicio: string
  fecha: string
  hora: string
  telefono?: string
}

export interface TimeSlot {
  time: string
  label: string
  available: boolean
}

export interface DaySchedule {
  open: number
  close: number
}

export interface GalleryItem {
  id: number
  src: string
  alt: string
  label: string
}
