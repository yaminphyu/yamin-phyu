"use client";
import { useState } from "react";

type Status = "idle" | "sending" | "sent" | "error";
const field = "min-w-0 w-full rounded-xl border-2 border-line bg-bg px-4 py-3 text-base font-normal text-ink placeholder:text-muted focus:border-a";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Request failed");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="mt-6 grid w-full max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2">
      <label className="grid min-w-0 gap-1.5 text-sm font-medium sm:text-base">Name
        <input name="name" required maxLength={100} placeholder="Enter your name" autoComplete="name" className={field} />
      </label>
      <label className="grid min-w-0 gap-1.5 text-sm font-medium sm:text-base">Email
        <input name="email" type="email" required maxLength={200} placeholder="Enter your email" autoComplete="email" className={field} />
      </label>
      <label className="grid min-w-0 gap-1.5 text-sm font-medium sm:col-span-2 sm:text-base">Message
        <textarea name="message" required rows={5} maxLength={5000} placeholder="Enter your message" className={field} />
      </label>
      <div className="flex flex-wrap items-center gap-3 sm:col-span-2 sm:gap-4">
        <button type="submit" disabled={status === "sending"}
          className="cursor-pointer rounded-full border-2 border-a bg-a px-6 py-3 font-semibold text-on-a shadow-[4px_4px_0_var(--b)] transition hover:-translate-x-px hover:-translate-y-px disabled:cursor-wait disabled:opacity-60">
          {status === "sending" ? "Sending..." : "Submit now"}
        </button>
        <p role="status" aria-live="polite" className="text-[.95rem] text-muted">
          {status === "sent" && "Thanks! Your message is on its way. I’ll reply soon."}
          {status === "error" && "The message didn’t send. Please try again or email me directly."}
        </p>
      </div>
    </form>
  );
}
