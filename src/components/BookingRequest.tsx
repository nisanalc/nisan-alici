"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

type Status = "idle" | "sending" | "sent" | "error";

export default function BookingRequest({ email }: { email: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    try {
      data.set("timezone", Intl.DateTimeFormat().resolvedOptions().timeZone);
    } catch {}
    const errs: Record<string, string> = {};
    if (!String(data.get("name") || "").trim()) errs.name = "Please tell me your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(data.get("email") || "").trim()))
      errs.email = "Please enter a valid email address.";
    if (!String(data.get("availability") || "").trim()) errs.availability = "Please suggest a few days or times.";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setStatus("sending");
    try {
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ "form-name": "booking-request", ...Object.fromEntries(data) } as Record<
          string,
          string
        >).toString(),
      });
      if (!res.ok) throw new Error();
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  const field =
    "peer w-full border-0 border-b border-ink/25 bg-transparent px-0 pb-3 pt-7 text-[17px] outline-none transition-colors placeholder-transparent focus:border-red";
  const label =
    "pointer-events-none absolute left-0 top-7 text-[17px] text-muted transition-all duration-300 peer-focus:top-0 peer-focus:text-[12px] peer-focus:tracking-[0.12em] peer-focus:uppercase peer-focus:text-red peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[12px] peer-[:not(:placeholder-shown)]:tracking-[0.12em] peer-[:not(:placeholder-shown)]:uppercase";

  return (
    <div className="rounded-[22px] bg-paper p-7 md:p-10">
      <AnimatePresence mode="wait">
        {status === "sent" ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex min-h-[420px] flex-col items-center justify-center text-center"
          >
            <span className="grid h-16 w-16 place-items-center rounded-full bg-green text-[28px] text-paper">✓</span>
            <p className="serif mt-6 text-[32px] leading-tight">Thank you, request received.</p>
            <p className="mt-3 max-w-[380px] text-[16px] leading-[1.6] text-ink/70">
              I&rsquo;ll get back to you by email shortly to confirm a time and send you the link to join.
            </p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={onSubmit}
            noValidate
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid gap-8"
          >
            <div>
              <p className="serif text-[26px] leading-tight">Request a call</p>
              <p className="mt-2 text-[15px] leading-[1.6] text-ink/65">
                Suggest a few times that work for you and I&rsquo;ll confirm one by email.
              </p>
            </div>

            <p className="hidden" aria-hidden>
              <label>
                Leave this empty: <input name="bot-field" tabIndex={-1} autoComplete="off" />
              </label>
            </p>

            <div className="grid gap-8 md:grid-cols-2">
              <div className="relative">
                <input id="b-name" name="name" placeholder="Name" autoComplete="name" className={field} aria-invalid={!!errors.name} aria-describedby={errors.name ? "b-name-err" : undefined} />
                <label htmlFor="b-name" className={label}>Name *</label>
                {errors.name && <p id="b-name-err" className="mt-2 text-[13px] text-red">{errors.name}</p>}
              </div>
              <div className="relative">
                <input id="b-email" name="email" type="email" placeholder="Email" autoComplete="email" className={field} aria-invalid={!!errors.email} aria-describedby={errors.email ? "b-email-err" : undefined} />
                <label htmlFor="b-email" className={label}>Email *</label>
                {errors.email && <p id="b-email-err" className="mt-2 text-[13px] text-red">{errors.email}</p>}
              </div>
            </div>

            <div className="relative">
              <textarea id="b-availability" name="availability" rows={2} placeholder="Days or times that suit you" className={`${field} resize-none`} aria-invalid={!!errors.availability} aria-describedby="b-availability-hint" />
              <label htmlFor="b-availability" className={label}>Days or times that suit you *</label>
              <p id="b-availability-hint" className={`mt-2 text-[13px] ${errors.availability ? "text-red" : "text-muted"}`}>
                {errors.availability ?? "For example: weekday mornings, or Tuesday after 2pm (UK time)"}
              </p>
            </div>

            <div className="relative">
              <textarea id="b-message" name="message" rows={3} placeholder="What would you like to talk about?" className={`${field} resize-none`} />
              <label htmlFor="b-message" className={label}>What would you like to talk about?</label>
            </div>

            {status === "error" && (
              <p className="rounded-xl bg-red/10 px-4 py-3 text-[14px] text-red-deep" role="alert">
                Sorry, your request couldn&rsquo;t be sent just now. Please try again, or email me at{" "}
                <a href={`mailto:${email}`} className="underline">
                  {email}
                </a>
                .
              </p>
            )}

            <button type="submit" disabled={status === "sending"} className="btn btn-red justify-self-start disabled:opacity-60">
              {status === "sending" ? "Sending…" : "Request my free call"} <span className="arrow">→</span>
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
