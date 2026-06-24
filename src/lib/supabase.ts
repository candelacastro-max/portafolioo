import { createClient } from '@supabase/supabase-js';

// Para conectarte a tu proyecto en Supabase, asegúrate de tener
// las siguientes variables definidas en tu archivo .env en la raíz:
// VITE_SUPABASE_URL="tu-url-de-supabase"
// VITE_SUPABASE_ANON_KEY="tu-anon-key-de-supabase"

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
