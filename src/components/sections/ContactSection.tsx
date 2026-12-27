"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Copy, Loader2 } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export default function ContactSection() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);

  const handleCopy = async (text: string, field: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2200);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
        form.reset();
        setTimeout(() => setStatus("idle"), 4000);
      } else {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 4000);
      }
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  return (
    <section id="contact" className="border-t border-ink py-24 sm:py-32">
      <div className="editorial-wrap grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-start">
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <h2 className="text-[clamp(44px,6vw,78px)] font-semibold tracking-[-0.048em] leading-[0.94] text-ink">
              Let&apos;s talk.
            </h2>
            <p className="text-[15.5px] text-ink-soft leading-relaxed max-w-[34ch]">
              Whether it&apos;s an applied AI role, research collaboration, or a
              systems build, my inbox is open.
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-2.5 flex-wrap">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 text-[17px] sm:text-[20px] font-semibold tracking-[-0.02em] text-ink hover:opacity-75 transition-opacity break-all sm:break-normal"
              >
                {PROFILE.email} <ArrowUpRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => handleCopy(PROFILE.email, "email")}
                aria-label="Copy email address"
                className={`w-9 h-9 rounded-lg border flex items-center justify-center transition-colors ${
                  copiedField === "email"
                    ? "bg-surface border-ink text-ink"
                    : "border-line bg-surface/60 hover:border-ink text-ink-soft"
                }`}
              >
                {copiedField === "email" ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            <div aria-live="polite" className="min-h-[18px]">
              {copiedField === "email" && (
                <p className="text-[12px] font-medium text-ink">Email copied</p>
              )}
              {copiedField === "phone" && (
                <p className="text-[12px] font-medium text-ink">Phone copied</p>
              )}
            </div>

            <div className="flex items-center gap-2.5 text-[14px] text-ink-soft">
              <span>{PROFILE.phone}</span>
              <button
                type="button"
                onClick={() => handleCopy(PROFILE.phone, "phone")}
                aria-label="Copy phone number"
                className="inline-flex items-center gap-1 text-[12px] font-medium hover:text-ink transition-colors"
              >
                {copiedField === "phone" ? (
                  <Check className="w-3.5 h-3.5" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span>Copy</span>
              </button>
              <span aria-hidden="true">·</span>
              <span>{PROFILE.location}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2 text-[14px] font-medium">
            {[
              { label: "LinkedIn", href: PROFILE.linkedinUrl },
              { label: "GitHub", href: PROFILE.githubUrl },
              { label: "Scholar", href: PROFILE.scholarUrl },
              { label: "Resume", href: PROFILE.resumeUrl },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="wave-target hover:opacity-75 transition-opacity inline-flex items-center gap-1"
              >
                <span className="wave-window">
                  <span className="wave-glyph" data-char={s.label}>
                    {s.label}
                  </span>
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-ink-soft" />
              </a>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-8">
          <input
            type="hidden"
            name="access_key"
            value="462473e1-126a-4990-9d38-a5e96cb5c9b9"
          />
          <input
            type="hidden"
            name="subject"
            value="New Message from gurarpit.in"
          />
          <input type="hidden" name="from_name" value="Portfolio Visitor" />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <label className="block space-y-2">
              <span className="text-[12px] font-semibold text-ink">
                Your name
              </span>
              <input
                type="text"
                name="name"
                autoComplete="name"
                required
                placeholder="What should I call you?"
                className="w-full min-h-[52px] bg-transparent border-0 border-b border-ink-soft focus:border-ink px-0 py-3 text-[17px] text-ink placeholder:text-ink-soft/65 focus:outline-none transition-colors"
              />
            </label>

            <label className="block space-y-2">
              <span className="text-[12px] font-semibold text-ink">
                Email address
              </span>
              <input
                type="email"
                name="email"
                autoComplete="email"
                required
                placeholder="you@company.com"
                className="w-full min-h-[52px] bg-transparent border-0 border-b border-ink-soft focus:border-ink px-0 py-3 text-[17px] text-ink placeholder:text-ink-soft/65 focus:outline-none transition-colors"
              />
            </label>
          </div>

          <label className="block space-y-2">
            <span className="text-[12px] font-semibold text-ink">
              What do you have in mind?
            </span>
            <textarea
              name="message"
              required
              rows={4}
              placeholder="A little about your opportunity, research collaboration, or project..."
              className="w-full bg-transparent border-0 border-b border-ink-soft focus:border-ink px-0 py-3 text-[17px] text-ink placeholder:text-ink-soft/65 focus:outline-none resize-none transition-colors"
            />
          </label>

          <div className="flex items-center gap-4">
            <button
              type="submit"
              disabled={status === "sending"}
              className="wave-target inline-flex items-center gap-2 px-7 py-3.5 rounded-[10px] bg-ink text-canvas text-[14px] font-semibold hover:opacity-90 disabled:opacity-60 transition-opacity"
            >
              {status === "sending" ? (
                <>
                  Sending... <Loader2 className="w-4 h-4 animate-spin" />
                </>
              ) : (
                <>
                  <span className="wave-window">
                    <span className="wave-glyph" data-char="Send message">
                      Send message
                    </span>
                  </span>
                  <ArrowUpRight className="w-4 h-4" />
                </>
              )}
            </button>

            {status === "success" && (
              <span className="text-[13px] font-medium text-emerald-700 dark:text-emerald-400">
                Message sent — thank you!
              </span>
            )}
            {status === "error" && (
              <span className="text-[13px] font-medium text-red-700 dark:text-red-400">
                Could not send. Email me directly at {PROFILE.email}.
              </span>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
