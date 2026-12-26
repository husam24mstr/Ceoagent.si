import { supabase } from "@/integrations/supabase/client";

/** True when the public Supabase env vars were present at build time. */
export function isSupabaseConfigured(): boolean {
  return Boolean(
    import.meta.env["VITE_SUPABASE_URL"] && import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"],
  );
}

export const SUPABASE_NOT_CONFIGURED =
  "Accounts are not configured yet: VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY are missing. Set them in Vercel environment variables and redeploy.";

/** The shared browser client. Only call when isSupabaseConfigured() is true. */
export function getSupabase() {
  return supabase;
}
