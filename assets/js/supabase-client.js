// Clickmint Supabase browser client.
// This publishable key is intended for use in public browser code.
// Never place a Supabase secret/service_role key in this file.
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.8/+esm';

const SUPABASE_URL = 'https://csinprqhilbjucskfqtf.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_U9IqC0oXbsWnsquqKkMEjQ_rCl7b69_';

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true
  }
});
