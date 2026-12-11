"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "motion/react";
import { profile } from "@/lib/content";
import { BlurWords, Spotlight } from "./ui/effects";
import { TechIcon } from "./ui/TechIcon";

// EmailJS IDs are public by design (they ship in the page's JavaScript either way).
// Env vars override them; lock the account to your domain under EmailJS > Account > Security.
const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "service_qjpp6jl";
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "template_7v6iisu";
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "i4V6GJG9QYszUtmyQ";

type Fields = { name: string; email: string; business: string; message: string };
const empty: Fields = { name: "", email: "", business: "", message: "" };

function LinkedInIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden>
      <path fill="#0A66C2" d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.8 0 0 .77 0 1.73v20.54C0 23.23.8 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

export default function Contact() {
  const [f, setF] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [copied, setCopied] = useState(false);

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });

  function validate() {
    const e: typeof errors = {};
    if (!f.name.trim()) e.name = "Write your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = "Write an email address with an @.";
    if (f.message.trim().length < 10) e.message = "Tell me a little about the project, at least a sentence.";
    return e;
  }

  async function submit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0];
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    // Without EmailJS keys, hand the message to the visitor's own email app.
    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      const body = `${f.message}\n\n${f.name}${f.business ? `, ${f.business}` : ""}\n${f.email}`;
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent("Website project")}&body=${encodeURIComponent(body)}`;
      return;
    }
    setStatus("sending");
    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        { from_name: f.name, from_email: f.email, reply_to: f.email, message: `${f.business ? `Business: ${f.business}\n\n` : ""}${f.message}` },
        { publicKey: PUBLIC_KEY },
      );
      setStatus("sent");
      setF(empty);
    } catch {
      setStatus("failed");
    }
  }

  const field =
    "mt-2 h-12 w-full rounded-xl border border-line bg-bg/70 px-4 text-[16px] text-ink outline-none transition-colors placeholder:text-dim focus:border-blue aria-[invalid=true]:border-[#ff6b6b]";

  const channels = [
    { label: "WhatsApp", value: profile.whatsappLabel, href: profile.whatsapp, icon: <TechIcon name="WhatsApp" size={20} /> },
    { label: "LinkedIn", value: "Victor Paula", href: profile.linkedin, icon: <LinkedInIcon /> },
    { label: "GitHub", value: "VCTRPL", href: profile.github, icon: <TechIcon name="GitHub" size={20} /> },
  ];

  return (
    <section id="contact" className="relative overflow-hidden py-28 sm:py-36">
      <div aria-hidden className="pointer-events-none absolute -left-40 top-20 h-[520px] w-[520px] rounded-full bg-orange/10 blur-[140px]" />
      <div aria-hidden className="pointer-events-none absolute -right-40 bottom-0 h-[520px] w-[520px] rounded-full bg-blue/15 blur-[140px]" />
      <div className="relative mx-auto w-[min(100%-48px,1280px)] sm:w-[min(100%-96px,1280px)]">
        <p className="label flex items-center gap-3">
          <span className="h-px w-8 bg-orange" />
          Contact
        </p>
        <BlurWords
          as="h2"
          text="Let’s make your website as good as your reviews."
          accent={["reviews."]}
          className="display mt-5 max-w-5xl text-[48px] sm:text-[76px] lg:text-[104px]"
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-5">
            <Spotlight className="rounded-3xl p-7">
              <p className="text-[13px] text-dim">Email me directly</p>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                <a href={`mailto:${profile.email}`} className="text-[20px] text-ink underline decoration-line underline-offset-4 transition-colors hover:decoration-orange sm:text-[22px]">
                  {profile.email}
                </a>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(profile.email);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 1800);
                  }}
                  className="h-11 rounded-full border border-line px-4 text-[13px] text-muted transition-colors hover:border-white/25 hover:text-ink"
                >
                  {copied ? "Copied" : "Copy address"}
                </button>
              </div>
            </Spotlight>

            <ul className="grid gap-3">
              {channels.map((c) => (
                <li key={c.label}>
                  <Spotlight
                    as="a"
                    href={c.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-4 rounded-2xl px-5 py-4 transition-transform hover:-translate-y-0.5"
                  >
                    <span className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-bg">{c.icon}</span>
                    <span className="flex-1">
                      <span className="block text-[13px] text-dim">{c.label}</span>
                      <span className="block text-[16px] text-ink">{c.value}</span>
                    </span>
                    <span aria-hidden className="text-dim transition-transform group-hover:translate-x-1 group-hover:text-orange">→</span>
                  </Spotlight>
                </li>
              ))}
            </ul>

            <a
              href={profile.quote}
              target="_blank"
              rel="noreferrer"
              className="beam group relative mt-auto block overflow-hidden rounded-3xl border border-blue/40 bg-gradient-to-br from-blue/25 to-bg-2 p-7 [--beam-c:#2f6bff]"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-blue">Packages and pricing</p>
              <p className="display mt-3 text-[32px]">See prices and request a quote</p>
              <p className="mt-2 text-[15px] text-muted">On the zed studio site, with the full scope of each package.</p>
              <span className="mt-5 inline-flex items-center gap-2 text-[14px] font-medium text-ink">
                Open zed-dev.vercel.app
                <span aria-hidden className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
              </span>
            </a>
          </div>

          <motion.div className="lg:col-span-7" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9 }}>
            <Spotlight as="form" onSubmit={submit} noValidate className="h-full rounded-3xl p-7 sm:p-10">
              <h3 className="display text-[36px]">Tell me about your business</h3>
              <p className="mt-2 text-[15px] text-muted">I’ll reply with a few questions and a rough timeline.</p>
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="f-name" className="text-[14px] text-muted">Your name</label>
                  <input id="f-name" autoComplete="name" value={f.name} onChange={set("name")} className={field} aria-invalid={!!errors.name} aria-describedby={errors.name ? "e-name" : undefined} />
                  {errors.name && <p id="e-name" className="mt-1.5 text-[13px] text-[#ff8a8a]">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="f-email" className="text-[14px] text-muted">Email</label>
                  <input id="f-email" type="email" autoComplete="email" value={f.email} onChange={set("email")} className={field} aria-invalid={!!errors.email} aria-describedby={errors.email ? "e-email" : undefined} />
                  {errors.email && <p id="e-email" className="mt-1.5 text-[13px] text-[#ff8a8a]">{errors.email}</p>}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="f-business" className="text-[14px] text-muted">Business and current website (optional)</label>
                  <input id="f-business" autoComplete="organization" value={f.business} onChange={set("business")} className={field} />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="f-message" className="text-[14px] text-muted">What do you need?</label>
                  <textarea id="f-message" rows={5} value={f.message} onChange={set("message")} className={`${field} h-auto py-3`} aria-invalid={!!errors.message} aria-describedby={errors.message ? "e-message" : undefined} />
                  {errors.message && <p id="e-message" className="mt-1.5 text-[13px] text-[#ff8a8a]">{errors.message}</p>}
                </div>
              </div>
              <button
                type="submit"
                disabled={status === "sending"}
                className="group relative mt-8 inline-flex h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-blue px-7 text-[15px] font-medium text-white shadow-[0_10px_40px_-10px_rgb(47_107_255/0.8)] transition-transform active:scale-[0.98] disabled:opacity-60 sm:w-auto"
              >
                <span aria-hidden className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-[300%]" />
                {status === "sending" ? "Sending" : "Send project details"}
              </button>
              <p role="status" className="mt-4 text-[14px] text-muted">
                {status === "sent" && "Your project details are in. I’ll reply by email soon."}
                {status === "failed" && `That didn’t go through. Your text is still here; try again or email ${profile.email}.`}
              </p>
            </Spotlight>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
