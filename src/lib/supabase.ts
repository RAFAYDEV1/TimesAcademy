import { createClient } from "@supabase/supabase-js";

const url = import.meta.env["VITE_SUPABASE_URL"] as string | undefined;
const key = import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"] as string | undefined;

/** null when env vars are missing: the site then runs on built-in defaults and the CMS shows setup help. */
export const supabase = url && key ? createClient(url, key) : null;

/** Throwaway client that never stores a session, so creating an account does not log the current admin out. */
export const signupClient = url && key ? createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } }) : null;
