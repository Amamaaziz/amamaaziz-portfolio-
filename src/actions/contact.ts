"use server";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { z } from "zod";
import { createPublicClient } from "@/lib/supabase/public";
import { requireAdmin } from "@/lib/auth";
import { logActivity } from "@/lib/activity";
import { rateLimit } from "@/lib/rate-limit";
import { contactSchema } from "@/validations/contact";
import type { ActionResult } from "@/types/actions";

const uuid = z.string().uuid();

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

async function sendNotificationEmail(data: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_NOTIFY_EMAIL;
  if (!apiKey || !to) return;

  const from = process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: data.email,
        subject: `[Portfolio] ${data.subject}`,
        text: `New message from ${data.name} (${data.email}):\n\n${data.message}`,
        html: `
          <div style="font-family:system-ui,sans-serif;max-width:600px;color:#282333;">
            <h2 style="color:#7052a0;">New Portfolio Message</h2>
            <p><strong>From:</strong> ${escapeHtml(data.name)} &lt;${escapeHtml(data.email)}&gt;</p>
            <p><strong>Subject:</strong> ${escapeHtml(data.subject)}</p>
            <hr style="border:none;border-top:1px solid #e6def5;margin:16px 0;" />
            <p style="white-space:pre-line;">${escapeHtml(data.message)}</p>
          </div>
        `,
      }),
    });
    if (!res.ok) {
      console.error("Contact notification email failed:", res.status, await res.text());
    }
  } catch (err) {
    console.error("Contact notification email error:", err);
  }
}

export async function submitContactMessage(
  input: unknown,
  honeypot?: string
): Promise<ActionResult> {
  // Silently succeed for bots that fill the hidden field.
  if (honeypot && honeypot.trim().length > 0) {
    return { ok: true };
  }

  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path.join(".");
      if (!(key in fieldErrors)) fieldErrors[key] = issue.message;
    }
    return { ok: false, error: "Please fix the highlighted fields.", fieldErrors };
  }

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const limit = rateLimit(`contact:${ip}`, 5, 10 * 60 * 1000);
  if (!limit.ok) {
    return {
      ok: false,
      error: `Too many messages sent. Please wait ${Math.ceil(limit.retryAfter / 60)} minute(s) and try again.`,
    };
  }

  const supabase = createPublicClient();
  const { error } = await supabase.from("contact_messages").insert({
    name: parsed.data.name,
    email: parsed.data.email,
    subject: parsed.data.subject,
    message: parsed.data.message,
    is_read: false,
  });

  if (error) {
    console.error("Contact submission failed:", error.code, error.message);
    return { ok: false, error: "Could not send your message right now. Please try again later." };
  }

  // Optional notification email (configured via env vars; never fails the saved submission).
  await sendNotificationEmail(parsed.data);

  revalidatePath("/admin", "layout");
  return { ok: true };
}

export async function markMessageRead(id: string, isRead: boolean): Promise<ActionResult> {
  if (!uuid.safeParse(id).success || typeof isRead !== "boolean") {
    return { ok: false, error: "Invalid request." };
  }

  let session;
  try {
    session = await requireAdmin();
  } catch {
    return { ok: false, error: "You are not authorized to do that." };
  }

  const { error } = await session.supabase
    .from("contact_messages")
    .update({ is_read: isRead })
    .eq("id", id);

  if (error) {
    console.error("Message update failed:", error.code, error.message);
    return { ok: false, error: "Could not update message status." };
  }

  await logActivity(session.supabase, session.user.id, "update", "contact_messages", id, {
    is_read: isRead,
  });
  revalidatePath("/admin", "layout");
  return { ok: true };
}

export async function deleteMessage(id: string): Promise<ActionResult> {
  if (!uuid.safeParse(id).success) {
    return { ok: false, error: "Invalid message ID." };
  }

  let session;
  try {
    session = await requireAdmin();
  } catch {
    return { ok: false, error: "You are not authorized to do that." };
  }

  const { error } = await session.supabase.from("contact_messages").delete().eq("id", id);
  if (error) {
    console.error("Message delete failed:", error.code, error.message);
    return { ok: false, error: "Could not delete the message." };
  }

  await logActivity(session.supabase, session.user.id, "delete", "contact_messages", id);
  revalidatePath("/admin", "layout");
  return { ok: true };
}
