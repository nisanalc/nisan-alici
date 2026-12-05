"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CALENDLY, EMAIL, FORM_ENDPOINT } from "@/lib/site";
import { MaskHeading, Reveal } from "./Reveal";

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const errs: Record<string, string> = {};
    if (!String(data.get("name") || "").trim()) errs.name = "Please tell me your name.";
    const email = String(data.get("email") || "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = "Please enter a valid email address.";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setStatus("sending");
    try {
      // Default: Netlify Forms (see public/__forms.html). A custom endpoint
      // such as Formspree can be set with NEXT_PUBLIC_FORM_ENDPOINT instead.
      const res = FORM_ENDPOINT
        ? await fetch(FORM_ENDPOINT, { method: "POST", headers: { Accept: "application/json" }, body: data })
        : await fetch("/__forms.html", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams({ "form-name": "contact", ...Object.fromEntries(data) } as Record<string, string>).toString(),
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
    <section id="contact" className="relative bg-paper-2 py-[clamp(96px,13vw,190px)]">
      <div className="wrap grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <p className="eyebrow mb-8 text-red">Contact me</p>
          <MaskHeading
            className="serif text-[clamp(48px,6.4vw,100px)] font-[330] leading-[0.95] tracking-[-0.03em]"
            lines={[<>Let&rsquo;s find</>, <>your way</>, <span key="f" className="serif-i text-red">forward.</span>]}
          />
          <Reveal className="mt-10 max-w-[420px] text-[18px] leading-[1.7] text-ink/80">
            Tell me a little about where you are and what feels difficult right now — or book a free discovery
            call straight away.
          </Reveal>
          <Reveal delay={0.1}>
            <a href={CALENDLY} target="_blank" rel="noopener" className="btn btn-red mt-9">
              Schedule a free call <span className="arrow">→</span>
            </a>
            <p className="mt-8 text-[15px] text-ink/70">
              Or email me at{" "}
              <a href={`mailto:${EMAIL}`} className="u-link text-ink">
                {EMAIL}
              </a>
            </p>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-6 lg:col-start-7">
          <div className="relative rounded-[24px] bg-paper p-7 shadow-[0_30px_80px_-40px_rgba(61,52,139,.3)] md:p-12">
            <AnimatePresence mode="wait">
              {status === "sent" ? (
                <motion.div
                  key="ok"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex min-h-[420px] flex-col items-start justify-center"
                  role="status"
                >
                  <span className="serif-i text-[64px] leading-none text-red">✶</span>
                  <p className="serif mt-6 text-[40px] leading-tight">Thank you for your message.</p>
                  <p className="mt-4 text-[17px] text-muted">I&rsquo;ll get back to you soon.</p>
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
                  <p className="hidden" aria-hidden>
                    <label>
                      Leave this empty: <input name="bot-field" tabIndex={-1} autoComplete="off" />
                    </label>
                  </p>
                  <div className="grid gap-8 md:grid-cols-2">
                    <div className="relative">
                      <input id="name" name="name" placeholder="Name" autoComplete="name" className={field} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined} />
                      <label htmlFor="name" className={label}>Name *</label>
                      {errors.name && <p id="name-err" className="mt-2 text-[13px] text-red">{errors.name}</p>}
                    </div>
                    <div className="relative">
                      <input id="email" name="email" type="email" placeholder="Email" autoComplete="email" className={field} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-err" : undefined} />
                      <label htmlFor="email" className={label}>Email *</label>
                      {errors.email && <p id="email-err" className="mt-2 text-[13px] text-red">{errors.email}</p>}
                    </div>
                  </div>
                  <div className="relative">
                    <input id="source" name="source" placeholder="How did you hear about me?" className={field} />
                    <label htmlFor="source" className={label}>How did you hear about me?</label>
                  </div>
                  <div className="relative">
                    <textarea id="message" name="message" rows={4} placeholder="How can I help you?" className={`${field} resize-none`} />
                    <label htmlFor="message" className={label}>How can I help you?</label>
                  </div>

                  {status === "error" && (
                    <p className="rounded-xl bg-red/10 px-4 py-3 text-[14px] text-red-deep" role="alert">
                      Sorry, your message couldn&rsquo;t be sent just now. Please try again, or{" "}
                      email me at{" "}
                      <a href={`mailto:${EMAIL}`} className="underline">
                        {EMAIL}
                      </a>
                      .
                    </p>
                  )}

                  <button type="submit" disabled={status === "sending"} className="btn btn-red justify-self-start disabled:opacity-60">
                    {status === "sending" ? "Sending…" : "Send my message"} <span className="arrow">→</span>
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
