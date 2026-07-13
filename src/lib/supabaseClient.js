import { createClient } from '@supabase/supabase-js'

// import.meta.env reads values from your .env file (Vite's way of handling env vars).
// VITE_ prefix is required — Vite only exposes vars that start with it to your frontend code.
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// This single 'supabase' object is what you'll use everywhere to:
// - sign users up / log them in (supabase.auth)
// - read/write expense data (supabase.from('expenses'))
export const supabase = createClient(supabaseUrl, supabaseAnonKey)
