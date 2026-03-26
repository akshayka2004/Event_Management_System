import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

const isConfigured = supabaseUrl && supabaseAnonKey && 
  supabaseUrl !== 'your_supabase_url' && 
  supabaseAnonKey !== 'your_supabase_anon_key'

if (!isConfigured) {
  console.warn(
    '%c⚠ Supabase not configured',
    'color: orange; font-weight: bold;',
    '\nPlease set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your .env file.\nThe app will run in demo mode without backend functionality.'
  )
}

// Use a valid placeholder URL format to prevent createClient from throwing
const url = isConfigured ? supabaseUrl : 'https://placeholder.supabase.co'
const key = isConfigured ? supabaseAnonKey : 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBsYWNlaG9sZGVyIiwicm9sZSI6ImFub24iLCJpYXQiOjE2MDAwMDAwMDAsImV4cCI6MTkwMDAwMDAwMH0.placeholder'

export const supabase = createClient(url, key)
export { isConfigured }
