"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { CheckCircle2, Lock, Mail, Send, ShieldCheck } from "lucide-react";
import SpatialCard from "@/components/ui/SpatialCard";
import { validateContactInput } from "@/lib/sanitize";

type FormStatus = "idle" | "loading" | "success" | "error";

const SUBMIT_COOLDOWN_MS = 10_000;

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState(""); // Honeypot
  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState<string>("");
  const [lastSentAt, setLastSentAt] = useState<number>(0);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFeedback("");

    const now = Date.now();
    if (now - lastSentAt < SUBMIT_COOLDOWN_MS) {
      setStatus("error");
      setFeedback("Please wait a few seconds before sending another message.");
      return;
    }

    const validation = validateContactInput({
      name,
      email,
      message,
      companyWebsite,
    });

    if (!validation.ok || !validation.sanitized) {
      setStatus("error");
      setFeedback(validation.error ?? "Please check your input and try again.");
      return;
    }

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID?.trim() ?? "";
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID?.trim() ?? "";
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY?.trim() ?? "";

    if (!serviceId || !templateId || !publicKey) {
      setStatus("error");
      setFeedback(
        "Email service is not configured yet. Please add EmailJS keys in .env.local."
      );
      return;
    }

    setStatus("loading");
    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          name: validation.sanitized.name,
          email: validation.sanitized.email,
          message: validation.sanitized.message,
        },
        { publicKey }
      );
      setStatus("success");
      setFeedback("Message sent securely. I'll get back to you soon.");
      setLastSentAt(now);
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Could not send your message right now. Please try again.");
    }
  };

  return (
    <section
      id="contact"
      className="relative z-10 scroll-mt-24 px-6 py-24 sm:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-cyan-400">
            05 // Get in Touch
          </p>
          <div className="mt-2 flex items-center gap-6">
            <h2 className="text-3xl font-black tracking-tight text-white sm:text-5xl">
              Contact Me
            </h2>
            <div className="h-px flex-1 bg-gradient-to-r from-cyan-400/40 via-emerald-400/20 to-transparent" />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Info */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="space-y-5 lg:col-span-5"
          >
            <SpatialCard className="p-7" enableTilt={false}>
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-xl font-bold text-white">
                Let&apos;s build something impactful.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300/90">
                Have a software engineering opportunity, full-stack product
                idea, or research collaboration in mind? Send a message via the
                sanitized contact form — no direct private phone numbers or
                unprotected endpoints are exposed on this page.
              </p>

              <div className="mt-6 flex items-center gap-2 rounded-xl border border-emerald-400/20 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-200">
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Input-sanitized &amp; rate-limited submission</span>
              </div>

              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="text-xs text-slate-400">
                  Looking for my full resume?
                </p>
                <Link
                  href="/unlock-cv"
                  className="mt-2 inline-flex items-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-400/15 px-4 py-2 text-xs font-semibold text-cyan-200 transition-all hover:bg-cyan-400 hover:text-slate-950"
                >
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Play Quick Puzzle to Unlock CV</span>
                </Link>
              </div>
            </SpatialCard>
          </motion.div>

          {/* Right Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <SpatialCard className="p-7 sm:p-9" enableTilt={false}>
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                {/* Honeypot anti-bot field (hidden from assistive tech & sighted users) */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="company-website">Company Website</label>
                  <input
                    id="company-website"
                    name="company_website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={companyWebsite}
                    onChange={(e) => setCompanyWebsite(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block font-mono text-xs uppercase tracking-widest text-slate-300"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      maxLength={100}
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-white/15 bg-[#060a14]/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/25"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block font-mono text-xs uppercase tracking-widest text-slate-300"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      maxLength={254}
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-white/15 bg-[#060a14]/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/25"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block font-mono text-xs uppercase tracking-widest text-slate-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    maxLength={2000}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about your project, role, or idea..."
                    className="w-full resize-none rounded-xl border border-white/15 bg-[#060a14]/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/25"
                  />
                  <p className="mt-1.5 text-right font-mono text-[11px] text-slate-500">
                    {message.length}/2000
                  </p>
                </div>

                <div className="flex flex-col-reverse items-start justify-between gap-4 sm:flex-row sm:items-center">
                  <div role="status" aria-live="polite" className="min-h-6 text-sm">
                    {status === "success" && (
                      <span className="inline-flex items-center gap-2 font-medium text-emerald-300">
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        {feedback}
                      </span>
                    )}
                    {status === "error" && (
                      <span className="font-medium text-rose-300">
                        {feedback}
                      </span>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-sky-400 px-6 py-3 text-sm font-bold text-slate-950 shadow-[0_0_24px_rgba(34,211,238,0.3)] transition-all hover:scale-[1.02] hover:shadow-[0_0_32px_rgba(34,211,238,0.5)] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>{status === "loading" ? "Sending..." : "Send Message"}</span>
                  </button>
                </div>
              </form>
            </SpatialCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
