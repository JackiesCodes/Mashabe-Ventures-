"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/content/site";

type Status = { tone: "ok" | "error"; text: string } | null;

const topics = ["General enquiry", "Partnership", "Product support", "Media"] as const;
const field =
  "w-full rounded-lg border border-line-strong bg-bg px-3 py-2.5 text-[0.95rem] text-ink transition focus:border-ink focus:bg-surface focus:shadow-[0_0_0_3px_rgba(17,17,17,0.08)] focus:outline-none";

/** Opens the visitor's email app with the message addressed to `site.email`. No server needed. */
export function ContactForm() {
  const [status, setStatus] = useState<Status>(null);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const topic = String(data.get("topic") ?? topics[0]);
    const emailInput = form.elements.namedItem("email") as HTMLInputElement;

    if (!name || !email || !message || !emailInput.checkValidity()) {
      setStatus({ tone: "error", text: "Please fill in your name, a valid email and a message." });
      return;
    }
    if (!site.email) {
      setStatus({ tone: "error", text: "Our contact email is being set up. Please try again soon." });
      return;
    }
    const subject = `[${topic}] Website enquiry from ${name}`;
    const body = `${message}\n\n—\n${name}\n${email}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus({ tone: "ok", text: "Opening your email app to send the message…" });
  }

  return (
    <form data-reveal noValidate onSubmit={onSubmit} className="rounded-2xl border border-line bg-surface p-5 sm:p-7">
      <div className="mb-4">
        <label htmlFor="cf-name" className="mb-1.5 block text-[0.8rem] font-medium text-ink-soft">Name</label>
        <input id="cf-name" name="name" type="text" autoComplete="name" required className={field} />
      </div>
      <div className="mb-4">
        <label htmlFor="cf-email" className="mb-1.5 block text-[0.8rem] font-medium text-ink-soft">Email</label>
        <input id="cf-email" name="email" type="email" autoComplete="email" required className={field} />
      </div>
      <div className="mb-4">
        <label htmlFor="cf-topic" className="mb-1.5 block text-[0.8rem] font-medium text-ink-soft">Topic</label>
        <select id="cf-topic" name="topic" className={field}>
          {topics.map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>
      <div className="mb-4">
        <label htmlFor="cf-message" className="mb-1.5 block text-[0.8rem] font-medium text-ink-soft">Message</label>
        <textarea id="cf-message" name="message" rows={5} required className={`${field} resize-y`} />
      </div>
      <button type="submit" className="btn btn-primary btn-glow mt-2 w-full py-3">Send message</button>
      <p
        role="status"
        aria-live="polite"
        className={`mt-3.5 min-h-[1.4em] text-sm ${status?.tone === "error" ? "text-red-700" : "text-green-700"}`}
      >
        {status?.text}
      </p>
    </form>
  );
}
