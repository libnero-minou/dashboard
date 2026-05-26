import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

// サーバーサイド専用クライアント (service_role key は公開しない)
export const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: { persistSession: false },
})
