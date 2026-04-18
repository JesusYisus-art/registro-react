// src/lib/supabase.js
// ─────────────────────────────────────────────────────────────────────────────
// Configura aquí tus credenciales de Supabase.
// 1. Ve a https://supabase.com → tu proyecto → Settings → API
// 2. Copia "Project URL" y "anon public key"
// 3. Reemplaza los valores de abajo (o usa variables de entorno en .env)
// ─────────────────────────────────────────────────────────────────────────────
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://TU_PROYECTO.supabase.co'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'TU_ANON_KEY'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
