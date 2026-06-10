import { createClient } from '@supabase/supabase-js'
import type { Reservation } from '@/types'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? ''

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type { Reservation }

/*
  SQL para crear las tablas en Supabase (ejecutar en el SQL Editor):

  CREATE TABLE reservations (
    id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nombre        TEXT NOT NULL,
    apellido      TEXT NOT NULL,
    servicio      TEXT NOT NULL,
    fecha         DATE NOT NULL,
    hora          TIME NOT NULL,
    telefono      TEXT,
    notes         TEXT,
    estado        TEXT NOT NULL DEFAULT 'pendiente'
                    CHECK (estado IN ('pendiente', 'confirmada', 'cancelada')),
    created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
    cancelled_at  TIMESTAMPTZ,
    updated_at    TIMESTAMPTZ
  );

  CREATE INDEX idx_reservations_slot ON reservations (fecha, hora, estado);
  CREATE INDEX idx_reservations_fecha ON reservations (fecha);

  CREATE TABLE blocked_slots (
    id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    fecha      DATE NOT NULL,
    hora       TIME,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
  );

  -- RLS: deshabilitar para empezar (o configurar políticas según necesidad)
  ALTER TABLE reservations DISABLE ROW LEVEL SECURITY;
  ALTER TABLE blocked_slots DISABLE ROW LEVEL SECURITY;
*/
