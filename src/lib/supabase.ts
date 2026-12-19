import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim();

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

console.log(
  "URL:",
  import.meta.env.VITE_SUPABASE_URL,
  "KEY set:",
  Boolean(import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY),
);
export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;
