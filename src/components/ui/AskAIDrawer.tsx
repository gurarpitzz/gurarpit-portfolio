"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUp, MessageSquare, X } from "lucide-react";
import { AI_KNOWLEDGE, PROFILE } from "@/data/portfolio";

interface Msg {
  role: "assistant" | "user";
  text: string;
}

const SUGGESTIONS = [
  "What does Gurarpit do at ICMR?",
  "Tell me about his patent & papers",
  "What is VibroBraille?",
  "Adobe Student Insider Ignite Talk?",
];

function answerQuestion(input: string): string {
  const q = input.toLowerCase();
  let bestScore = 0;
  let bestAnswer = "";

  for (const entry of AI_KNOWLEDGE) {
    let score = 0;
    for (const kw of entry.keywords) {
      if (q.includes(kw)) score += kw.length > 5 ? 2 : 1;
    }
    if (score > bestScore) {
      bestScore = score;
      bestAnswer = entry.answer;
    }
  }

  if (bestAnswer) return bestAnswer;
  return `Gurarpit Singh is an Applied AI & ML Systems Researcher (BCA '27 at VIPS-TC, CGPA 9.24/10). Try asking about ICMR, Adobe, his Indian patent, quantum/protein papers, ARES, Project LEAN, AETHER, VibroBraille, or how to reach him (${PROFILE.email}).`;
}

export default function AskAIDrawer() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Msg[]>([]);
  const endRef = useRef<HTMLDivElement | null>(null);

  // Match Aswin: hidden at hero top (y=0), smoothly appears after scrolling past hero
  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 360 || open);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const ask = (question: string) => {
    const trimmed = question.trim();
    if (!trimmed) return;
    setMessages((prev) => [
      ...prev,
      { role: "user", text: trimmed },
      { role: "assistant", text: answerQuestion(trimmed) },
    ]);
    setInput("");
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Ask AI about Gurarpit"
        className={`fixed right-4 bottom-[max(18px,env(safe-area-inset-bottom))] sm:bottom-6 sm:right-6 z-[90] inline-flex items-center justify-center gap-2 w-[46px] h-[46px] p-0 rounded-[14px] sm:w-auto sm:h-auto sm:px-4 sm:py-2.5 sm:rounded-full bg-ink text-canvas text-[13px] font-semibold shadow-[0_12px_32px_rgba(0,0,0,0.28)] border border-canvas/10 transition-all duration-300 ${
          visible && !open
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-3 pointer-events-none"
        }`}
      >
        <MessageSquare className="w-4 h-4 shrink-0" />
        <span className="hidden sm:inline">Ask AI</span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[115] bg-black/35 backdrop-blur-[2px]"
          onClick={() => setOpen(false)}
        >
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Gurarpit's AI Assistant"
            onClick={(e) => e.stopPropagation()}
            className="fixed inset-x-3 bottom-[max(12px,env(safe-area-inset-bottom))] top-auto h-[min(640px,calc(100dvh-24px))] sm:inset-auto sm:top-6 sm:right-6 sm:bottom-6 sm:h-auto sm:w-[430px] flex flex-col rounded-[20px] sm:rounded-[22px] bg-canvas text-ink border border-line shadow-[0_24px_64px_-24px_rgba(0,0,0,0.55)] overflow-hidden"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-line">
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-full bg-ink text-canvas font-bold text-[15px] grid place-items-center">
                  G.
                </span>
                <div>
                  <h2 className="text-[14px] font-semibold leading-tight">
                    {PROFILE.firstName}&apos;s AI Assistant
                  </h2>
                  <p className="text-[11px] text-ink-soft">
                    Grounded in 2026 resume &amp; papers
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close AI assistant"
                className="w-9 h-9 rounded-full border border-line flex items-center justify-center hover:bg-surface transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-3">
              {messages.length === 0 ? (
                <div className="h-full flex flex-col justify-center gap-5">
                  <div className="space-y-2">
                    <h3 className="text-[28px] font-semibold tracking-[-0.035em] leading-[1.08] text-ink">
                      Get to know <br />
                      Gurarpit&apos;s work.
                    </h3>
                    <p className="text-[13.5px] text-ink-soft leading-relaxed">
                      Ask about his ICMR pipelines, Adobe Ignite Talk, Indian patent,
                      quantum/protein papers, or applied AI builds.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {SUGGESTIONS.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => ask(s)}
                        className="text-[12px] font-medium px-3 py-1.5 rounded-full bg-surface border border-line text-ink hover:border-ink transition-colors"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <>
                  {messages.map((m, idx) => (
                    <div
                      key={idx}
                      className={`text-[13.5px] leading-[1.55] px-4 py-2.5 rounded-2xl max-w-[90%] ${
                        m.role === "user"
                          ? "ml-auto bg-ink text-canvas"
                          : "bg-surface border border-line text-ink"
                      }`}
                    >
                      {m.text}
                    </div>
                  ))}
                  <div ref={endRef} />
                </>
              )}
            </div>

            <div className="p-4 border-t border-line space-y-2">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  ask(input);
                }}
                className="flex items-center gap-2 p-1.5 pl-4 rounded-full bg-surface border border-line focus-within:border-ink transition-colors"
              >
                <input
                  id="ask-ai-input"
                  name="question"
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask anything about Gurarpit..."
                  className="flex-1 bg-transparent text-[13.5px] text-ink placeholder:text-ink-soft/70 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Send question"
                  className="w-9 h-9 rounded-full bg-ink text-canvas flex items-center justify-center shrink-0 hover:opacity-90"
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
              </form>
              <p className="text-[10px] text-ink-soft text-center">
                Answers generated directly from Gurarpit&apos;s verified 2026 profile.
              </p>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
