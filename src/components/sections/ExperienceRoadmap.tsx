"use client";

import React, { useEffect, useRef } from "react";
import { EXPERIENCE_STOPS } from "@/data/portfolio";

export default function ExperienceRoadmap() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);

  // Scroll-scrubbed ink stroke along the sine-wave roadmap
  useEffect(() => {
    const section = sectionRef.current;
    const path = pathRef.current;
    if (!section || !path) return;

    const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mqReduce.matches) {
      path.style.strokeDashoffset = "0";
      return;
    }

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.85;
      const end = vh * 0.25;
      const progress = Math.max(0, Math.min(1, (start - rect.top) / Math.max(1, start - end)));
      path.style.strokeDashoffset = String(1 - progress);
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const offsets = [0, 74, 14, 86, 22];

  return (
    <section id="experience" ref={sectionRef} className="border-t border-ink py-24 sm:py-32">
      <div className="editorial-wrap">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <h2 className="text-[clamp(44px,5.8vw,74px)] font-semibold tracking-[-0.045em] leading-[0.96] text-ink">
            Experience.
          </h2>
          <p className="text-[15px] text-ink-soft max-w-[24ch] leading-relaxed">
            Current work. Back to the foundations.
          </p>
        </div>

        {/* Desktop Scroll-Scrubbed Sine-Wave Roadmap */}
        <div className="journey-roadmap relative hidden lg:grid grid-cols-5 gap-7 pt-6">
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 160"
            preserveAspectRatio="none"
            className="journey-road pointer-events-none absolute inset-x-0 top-0 h-[160px] w-full overflow-visible"
          >
            <path
              className="journey-road-base"
              d="M 100 32 C 210 32, 230 106, 350 106 C 470 106, 490 46, 600 46 C 710 46, 730 118, 850 118 C 970 118, 990 54, 1100 54"
            />
            <path
              ref={pathRef}
              pathLength={1}
              style={{ strokeDashoffset: 1 }}
              className="journey-road-ink"
              d="M 100 32 C 210 32, 230 106, 350 106 C 470 106, 490 46, 600 46 C 710 46, 730 118, 850 118 C 970 118, 990 54, 1100 54"
            />
          </svg>

          {EXPERIENCE_STOPS.map((stop, idx) => (
            <article
              key={stop.org + stop.role}
              style={{ marginTop: offsets[idx] }}
              className="relative flex flex-col items-start min-w-0 z-10"
            >
              <div className="mb-8 flex items-center justify-center w-full lg:justify-start lg:pl-[calc(50%-18px)]">
                {stop.current ? (
                  <span className="w-9 h-9 rounded-full bg-ink flex items-center justify-center shadow-[0_6px_18px_rgba(20,20,20,0.2)]">
                    <span className="w-2.5 h-2.5 rounded-full bg-canvas" />
                  </span>
                ) : (
                  <span className="w-9 h-9 rounded-full bg-canvas border border-ink flex items-center justify-center">
                    <span className="w-2 h-2 rounded-full bg-ink" />
                  </span>
                )}
              </div>

              {stop.badge && (
                <span className="inline-block px-2.5 py-1 rounded-[5px] bg-ink text-canvas text-[11px] font-semibold mb-3">
                  {stop.badge}
                </span>
              )}

              <p className="text-[12px] text-ink-soft font-medium mb-2">
                {stop.period}
              </p>

              <h3 className="text-[20px] font-semibold tracking-[-0.03em] leading-[1.16] text-ink">
                {stop.role}
              </h3>

              <div className="flex items-start gap-2.5 mt-3 mb-3 w-full">
                <span className="w-8 h-8 rounded-[8px] bg-white border border-black/10 p-1 flex items-center justify-center shrink-0 shadow-[0_2px_8px_rgba(0,0,0,0.08)] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={stop.logo}
                    alt={stop.logoAlt}
                    width={32}
                    height={32}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain"
                  />
                </span>
                <div className="min-w-0">
                  <p className="text-[13.5px] font-semibold text-ink/90 leading-snug">
                    {stop.org}
                  </p>
                  <p className="text-[11.5px] text-ink-soft mt-0.5">
                    {stop.location}
                  </p>
                </div>
              </div>

              <p className="text-[13.5px] leading-[1.58] text-ink-soft">
                {stop.summary}
              </p>
            </article>
          ))}
        </div>

        {/* Mobile / Tablet Vertical Timeline */}
        <div className="lg:hidden relative pl-8 border-l border-line space-y-10">
          {EXPERIENCE_STOPS.map((stop) => (
            <article key={stop.org + stop.role} className="relative space-y-2">
              <span
                className={`absolute -left-[41px] top-1 w-4 h-4 rounded-full border border-ink ${
                  stop.current ? "bg-ink" : "bg-canvas"
                }`}
              />
              <div className="flex flex-wrap items-center gap-2">
                {stop.badge && (
                  <span className="px-2 py-0.5 rounded-[4px] bg-ink text-canvas text-[10.5px] font-semibold">
                    {stop.badge}
                  </span>
                )}
                <span className="text-[12px] text-ink-soft">{stop.period}</span>
              </div>
              <h3 className="text-[20px] font-semibold tracking-[-0.03em] text-ink">
                {stop.role}
              </h3>
              <div className="flex items-center gap-2.5 pt-0.5">
                <span className="w-8 h-8 rounded-[8px] bg-white border border-black/10 p-1 flex items-center justify-center shrink-0 shadow-[0_2px_8px_rgba(0,0,0,0.08)] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={stop.logo}
                    alt={stop.logoAlt}
                    width={32}
                    height={32}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain"
                  />
                </span>
                <p className="text-[14px] font-medium text-ink/90 leading-snug">
                  {stop.org}
                  <span className="text-ink-soft font-normal">
                    {" "}
                    · {stop.location}
                  </span>
                </p>
              </div>
              <p className="text-[14px] text-ink-soft leading-relaxed">
                {stop.summary}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
