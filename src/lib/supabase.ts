import { createClient } from '@supabase/supabase-js'

export type ContactMessage = {
  id?: number
  name: string
  email: string
  phone?: string
  service?: string
  message: string
  created_at?: string
}

export function getSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!url || !key || url === 'your_supabase_project_url') {
    return null
  }
  return createClient(url, key)
}
