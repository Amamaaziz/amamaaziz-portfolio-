import { createClient } from "@supabase/supabase-js";

// Anonymous, cookie-free client for public portfolio content.
// Safe: it only ever sees what the RLS "public read" policies allow.
export const createPublicClient = () =>
  createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { auth: { persistSession: false, autoRefreshToken: false } }
  );