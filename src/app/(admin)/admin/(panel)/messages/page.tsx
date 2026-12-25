import { connection } from "next/server";
import { AdminPageTitle } from "@/components/admin/AdminPageTitle";
import { MessagesManager } from "@/components/admin/MessagesManager";
import { requireAdmin } from "@/lib/auth";
import type { AdminMessage } from "@/types/admin";

export const metadata = { title: "Contact messages" };

export default async function MessagesPage() {
  await connection();
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase
    .from("contact_messages")
    .select("id, name, email, subject, message, is_read, created_at")
    .order("created_at", { ascending: false });

  if (error) throw new Error(`Admin messages: ${error.message}`);

  return (
    <div className="space-y-6">
      <AdminPageTitle
        title="Contact messages"
        description="Read, filter, and manage submissions from your public contact form."
      />
      <MessagesManager rows={(data ?? []) as AdminMessage[]} />
    </div>
  );
}
