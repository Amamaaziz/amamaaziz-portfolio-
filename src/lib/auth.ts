import "server-only";
import { cache } from "react";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";

// Verified user + admin flag. Deduplicated within a single request.
export const getAdminSession = cache(async () => {
  await connection();
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { user: null, isAdmin: false, supabase };
  const { data } = await supabase.rpc("is_admin");
  return { user, isAdmin: data === true, supabase };
});

// Use at the top of every admin data function and Server Action.
export async function requireAdmin() {
  const { user, isAdmin, supabase } = await getAdminSession();
  if (!user || !isAdmin) throw new Error("Unauthorized");
  return { user, supabase };
}