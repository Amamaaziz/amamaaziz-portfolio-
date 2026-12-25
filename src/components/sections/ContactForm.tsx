"use client";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { submitContactMessage } from "@/actions/contact";
import { contactSchema, type ContactInput } from "@/validations/contact";

const field =
  "w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm outline-none transition placeholder:text-muted focus:border-lavender focus:ring-2 focus:ring-lavender/40";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");
  const [serverError, setServerError] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState("");
  const [pending, start] = useTransition();

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<ContactInput>({ resolver: zodResolver(contactSchema) });

  const onSubmit = (values: ContactInput) => {
    setStatus("idle");
    setServerError(null);
    start(async () => {
      const res = await submitContactMessage(values, honeypot);
      if (res.ok) {
        setStatus("sent");
        reset();
        setHoneypot("");
      } else {
        setStatus("error");
        setServerError(res.error);
        for (const [key, message] of Object.entries(res.fieldErrors ?? {})) {
          setError(key as keyof ContactInput, { message });
        }
      }
    });
  };

  const error = (id: string, msg?: string) =>
    msg ? (
      <p id={id} role="alert" className="mt-1 text-xs text-red-600 dark:text-red-400">
        {msg}
      </p>
    ) : null;

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-5 rounded-card border border-line bg-surface p-6 shadow-soft sm:p-8"
    >
      {status === "sent" && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-xl bg-lavender-soft/50 p-4 text-sm text-purple-dark dark:bg-purple-dark dark:text-lavender-soft"
        >
          <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-purple-deep dark:text-lavender" aria-hidden />
          <div>
            <p className="font-medium">Message sent!</p>
            <p className="mt-0.5 opacity-90">
              Thanks for reaching out. Your message has been received and I&rsquo;ll get back to you soon.
            </p>
          </div>
        </div>
      )}

      {status === "error" && serverError && (
        <p role="alert" className="rounded-xl bg-red-500/10 p-4 text-sm text-red-700 dark:text-red-300">
          {serverError}
        </p>
      )}

      {/* Honeypot field to catch bots quietly */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium">Name</label>
          <input
            id="name"
            className={field}
            autoComplete="name"
            placeholder="Your name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            {...register("name")}
          />
          {error("name-error", errors.name?.message)}
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium">Email</label>
          <input
            id="email"
            type="email"
            className={field}
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
          />
          {error("email-error", errors.email?.message)}
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="mb-1.5 block text-sm font-medium">Subject</label>
        <input
          id="subject"
          className={field}
          placeholder="What is this about?"
          aria-invalid={!!errors.subject}
          aria-describedby={errors.subject ? "subject-error" : undefined}
          {...register("subject")}
        />
        {error("subject-error", errors.subject?.message)}
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium">Message</label>
        <textarea
          id="message"
          rows={6}
          className={field}
          placeholder="Tell me about your project, timeline, or question…"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          {...register("message")}
        />
        {error("message-error", errors.message?.message)}
      </div>

      <button
        type="submit"
        disabled={pending}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-purple-deep px-8 py-3 text-sm font-medium text-white shadow-soft transition hover:bg-purple-dark disabled:opacity-60"
      >
        {pending ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden /> Sending…
          </>
        ) : (
          <>
            <Send className="size-4" aria-hidden /> Send message
          </>
        )}
      </button>
    </form>
  );
}
