import { createClient } from '@supabase/supabase-js';
console.log("Supabase URL:", import.meta.env.VITE_SUPABASE_URL);
console.log("Supabase Key:", import.meta.env.VITE_SUPABASE_ANON_KEY);

// Vite requires 'import.meta.env' and the 'VITE_' prefix
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error("Connection Error: Supabase keys are missing in .env");
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);