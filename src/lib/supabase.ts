// ============================================================
// Supabase client stub — single instance, imported everywhere.
// Never re-instantiate Supabase outside this file.
//
// TO ACTIVATE:
// 1. npm install @supabase/supabase-js
// 2. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local
// 3. Uncomment the createClient lines below and delete the stub return.
// ============================================================

import { config } from '@/config/config';

export async function getSupabaseClient() {
  if (!config.supabase.url || !config.supabase.anonKey) {
    // Supabase not configured — app runs on dummy data.
    return null;
  }

  // TODO: uncomment when @supabase/supabase-js is installed
  // const { createClient } = await import('@supabase/supabase-js');
  // return createClient(config.supabase.url, config.supabase.anonKey);
  return null;
}
