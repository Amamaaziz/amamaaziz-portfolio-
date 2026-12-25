"use client";
import { useRef, useState, useTransition } from "react";
import { ExternalLink, FileDown, FileText, Loader2, Trash2, UploadCloud } from "lucide-react";
import { deleteResume, saveResume } from "@/actions/resume";
import { uploadFile } from "@/lib/upload-client";
import { cn } from "@/lib/utils";
import { Modal } from "./Modal";

export function ResumeManager({ initialUrl, hasProfile }: { initialUrl: string | null; hasProfile: boolean }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [url, setUrl] = useState<string | null>(initialUrl);
  const [uploading, setUploading] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "ok" | "error"; text: string } | null>(null);
  const [pending, start] = useTransition();

  const handleFile = async (file?: File) => {
    if (!file) return;
    setFeedback(null);
    setUploading(true);
    try {
      const uploaded = await uploadFile("resume", file);
      if ("error" in uploaded) {
        setFeedback({ type: "error", text: uploaded.error });
        return;
      }
      start(async () => {
        const res = await saveResume(uploaded.url);
        if (!res.ok) {
          setFeedback({ type: "error", text: res.error });
        } else {
          setUrl(uploaded.url);
          setFeedback({ type: "ok", text: "Resume uploaded. The public download link is now updated." });
        }
      });
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const handleDelete = () => {
    setConfirmDelete(false);
    setFeedback(null);
    start(async () => {
      const res = await deleteResume();
      if (!res.ok) setFeedback({ type: "error", text: res.error });
      else {
        setUrl(null);
        setFeedback({ type: "ok", text: "Resume deleted." });
      }
    });
  };

  const busy = uploading || pending;

  return (
    <div className="max-w-3xl space-y-6">
      {!hasProfile && (
        <p role="alert" className="rounded-xl bg-amber-500/10 p-4 text-sm text-amber-800 dark:text-amber-300">
          Save your Profile first under Profile Management before uploading a resume.
        </p>
      )}

      {feedback && (
        <p
          role={feedback.type === "error" ? "alert" : "status"}
          className={cn(
            "rounded-xl p-4 text-sm",
            feedback.type === "error"
              ? "bg-red-500/10 text-red-700 dark:text-red-300"
              : "bg-lavender-soft/50 text-purple-dark dark:bg-purple-dark dark:text-lavender-soft"
          )}
        >
          {feedback.text}
        </p>
      )}

      <div className="rounded-card border border-line bg-surface p-6 shadow-soft sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-lavender-gradient text-white">
              <FileText className="size-6" aria-hidden />
            </span>
            <div>
              <h2 className="font-display text-lg">
                {url ? "Current resume PDF" : "No resume uploaded"}
              </h2>
              <p className="mt-1 text-sm text-muted">
                {url
                  ? "Visitors can download this PDF from your About page."
                  : "Upload a PDF file (max 5 MB) to enable the download link on your portfolio."}
              </p>
            </div>
          </div>

          <input
            ref={inputRef}
            id="resume-upload"
            type="file"
            accept="application/pdf"
            className="sr-only"
            onChange={(e) => handleFile(e.target.files?.[0])}
          />

          <button
            type="button"
            disabled={busy || !hasProfile}
            onClick={() => inputRef.current?.click()}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-purple-deep px-6 py-2.5 text-sm font-medium text-white shadow-soft transition hover:bg-purple-dark disabled:opacity-60"
          >
            {busy ? (
              <><Loader2 className="size-4 animate-spin" /> Processing…</>
            ) : (
              <><UploadCloud className="size-4" /> {url ? "Replace PDF" : "Upload PDF"}</>
            )}
          </button>
        </div>

        {url && (
          <div className="mt-6 space-y-5 border-t border-line pt-6">
            <div className="flex flex-wrap gap-3">
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm transition hover:border-lavender hover:text-purple-deep dark:hover:text-lavender"
              >
                <ExternalLink className="size-4" /> Open in new tab
              </a>
              <a
                href={url}
                download
                className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm transition hover:border-lavender hover:text-purple-deep dark:hover:text-lavender"
              >
                <FileDown className="size-4" /> Download PDF
              </a>
              <button
                type="button"
                disabled={busy}
                onClick={() => setConfirmDelete(true)}
                className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-red-600 transition hover:bg-red-500/10 disabled:opacity-60 dark:text-red-400"
              >
                <Trash2 className="size-4" /> Delete resume
              </button>
            </div>

            <div className="overflow-hidden rounded-2xl border border-line bg-[var(--bg)]">
              <iframe
                src={url}
                title="Resume preview"
                className="h-[32rem] w-full"
              />
            </div>
          </div>
        )}
      </div>

      <Modal open={confirmDelete} onClose={() => setConfirmDelete(false)} title="Delete resume?">
        <div className="space-y-5">
          <p className="text-sm">
            The current resume PDF will be permanently removed from Supabase Storage and the download button will be hidden on your public site.
          </p>
          <div className="flex justify-end gap-3">
            <button
              onClick={() => setConfirmDelete(false)}
              className="rounded-full border border-line px-6 py-2.5 text-sm text-muted hover:border-lavender"
            >
              Cancel
            </button>
            <button
              disabled={busy}
              onClick={handleDelete}
              className="rounded-full bg-red-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-60"
            >
              Delete
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
