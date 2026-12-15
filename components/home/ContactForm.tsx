"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "sending" | "success" | "error";

const field =
  "w-full rounded-md border border-line bg-page px-4 py-2.5 text-small text-fg placeholder:text-fg-muted focus:border-brand focus:outline-none";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    setError("");

    const data = new FormData(form);
    data.append("access_key", process.env.NEXT_PUBLIC_FORM_ACCESS_KEY ?? "");
    data.append("subject", "New message from lahirushiran.dev");

    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      const json = await res.json();
      if (json.success) {
        setStatus("success");
        form.reset();
      } else {
        setError(json.message ?? "Something went wrong. Please email me instead.");
        setStatus("error");
      }
    } catch {
      setError("Network error. Please email me instead.");
      setStatus("error");
    }
  };

  return (
    <form onSubmit={onSubmit} className="mt-5 grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="mb-1.5 block text-small text-fg-muted">
            Name
          </label>
          <input id="cf-name" name="name" type="text" required autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor="cf-email" className="mb-1.5 block text-small text-fg-muted">
            Email
          </label>
          <input id="cf-email" name="email" type="email" required autoComplete="email" className={field} />
        </div>
      </div>
      <div>
        <label htmlFor="cf-message" className="mb-1.5 block text-small text-fg-muted">
          Message
        </label>
        <textarea id="cf-message" name="message" required rows={4} className={`${field} resize-y`} />
      </div>
      {/* honeypot for bots (Web3Forms convention) */}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} aria-hidden="true" />

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="rounded-md bg-brand px-5 py-2.5 text-small font-semibold text-on-brand hover:brightness-110 disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
        <p aria-live="polite" className="text-small">
          {status === "success" && <span className="text-brand-text">Thanks, message sent. I&apos;ll reply soon.</span>}
          {status === "error" && <span className="text-fg">{error}</span>}
        </p>
      </div>
    </form>
  );
}
