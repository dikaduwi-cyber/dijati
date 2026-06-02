import { createClient } from '@supabase/supabase-js';

// Gunakan variabel dari file .env agar aman
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Supabase URL atau Anon Key belum diset di file .env');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);