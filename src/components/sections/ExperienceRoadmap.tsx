"use client";

import React, { useEffect, useRef, useState } from "react";
import { EXPERIENCE_STOPS } from "@/data/portfolio";

export default function ExperienceRoadmap() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const mobileRoadmapRef = useRef<HTMLDivElement | null>(null);
  const mobilePathRef = useRef<SVGPathElement | null>(null);
  const [mobileRoad, setMobileRoad] = useState({ d: "", width: 1, height: 1 });

  // Measure dynamic curved vertical S-wave road for mobile/tablet
  useEffect(() => {
    const container = mobileRoadmapRef.current;
    if (!container) return;

    let disposed = false;
    const measure = () => {
      if (disposed) return;
      const rect = container.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;

      const markers = Array.from(
        container.querySelectorAll<HTMLElement>(".journey-stop-marker-mobile")
      ).map((el) => {
        const mr = el.getBoundingClientRect();
        return {
          x: mr.left - rect.left + mr.width / 2,
          y: mr.top - rect.top + mr.height / 2,
        };
      });

      if (markers.length < 2) return;
      let d = `M ${markers[0].x} ${markers[0].y}`;
      for (let i = 1; i < markers.length; i++) {
        const p0 = markers[i - 1];
        const p1 = markers[i];
        const midY = (p0.y + p1.y) / 2;
        d += ` C ${p0.x + 24} ${midY}, ${p1.x - 16} ${midY}, ${p1.x} ${p1.y}`;
      }
      setMobileRoad({ d, width: rect.width, height: rect.height });
    };

    const ro = new ResizeObserver(measure);
    ro.observe(container);
    container.querySelectorAll(".journey-stop-mobile").forEach((el) => ro.observe(el));
    measure();
    document.fonts.ready.then(measure);

    return () => {
      disposed = true;
      ro.disconnect();
    };
  }, []);

  // Scroll-scrubbed ink stroke along both desktop sine-wave & mobile vertical S-wave
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mqReduce.matches) {
      if (pathRef.current) pathRef.current.style.strokeDashoffset = "0";
      if (mobilePathRef.current) mobilePathRef.current.style.strokeDashoffset = "0";
      return;
    }

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;

      if (pathRef.current) {
        const start = vh * 0.85;
        const end = vh * 0.25;
        const progress = Math.max(
          0,
          Math.min(1, (start - rect.top) / Math.max(1, start - end))
        );
        pathRef.current.style.strokeDashoffset = String(1 - progress);
      }

      if (mobilePathRef.current && mobileRoadmapRef.current) {
        const mr = mobileRoadmapRef.current.getBoundingClientRect();
        const start = vh * 0.78;
        const total = Math.max(1, mr.height * 0.92);
        const progress = Math.max(0, Math.min(1, (start - mr.top) / total));
        mobilePathRef.current.style.strokeDashoffset = String(1 - progress);
      }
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
  }, [mobileRoad.d]);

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

              {stop.extraPoint && (
                <p className="mt-2.5 pl-3 border-l border-ink/25 text-[13px] leading-[1.55] text-ink-soft">
                  {stop.extraPoint}
                </p>
              )}
            </article>
          ))}
        </div>

        {/* Mobile / Tablet Curved Vertical S-Wave Roadmap */}
        <div
          ref={mobileRoadmapRef}
          className="lg:hidden relative space-y-11 mt-2"
        >
          {mobileRoad.d && (
            <svg
              aria-hidden="true"
              viewBox={`0 0 ${mobileRoad.width} ${mobileRoad.height}`}
              preserveAspectRatio="none"
              className="journey-road pointer-events-none absolute inset-0 w-full h-full overflow-visible"
            >
              <path className="journey-road-base" d={mobileRoad.d} />
              <path
                ref={mobilePathRef}
                pathLength={1}
                style={{ strokeDashoffset: 1 }}
                className="journey-road-ink"
                d={mobileRoad.d}
              />
            </svg>
          )}

          {EXPERIENCE_STOPS.map((stop) => (
            <article
              key={stop.org + stop.role}
              className="journey-stop-mobile relative z-10 grid grid-cols-[38px_minmax(0,1fr)] gap-5 items-start"
            >
              <div className="pt-0.5">
                {stop.current ? (
                  <span className="journey-stop-marker-mobile w-[38px] h-[38px] rounded-full bg-ink flex items-center justify-center shadow-[0_6px_18px_rgba(20,20,20,0.2)]">
                    <span className="w-2.5 h-2.5 rounded-full bg-canvas" />
                  </span>
                ) : (
                  <span className="journey-stop-marker-mobile w-[38px] h-[38px] rounded-full bg-canvas border border-ink flex items-center justify-center">
                    <span className="w-2 h-2 rounded-full bg-ink" />
                  </span>
                )}
              </div>

              <div className="space-y-2 pt-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  {stop.badge && (
                    <span className="px-2.5 py-0.5 rounded-[5px] bg-ink text-canvas text-[10.5px] font-semibold">
                      {stop.badge}
                    </span>
                  )}
                  <span className="text-[12px] text-ink-soft">{stop.period}</span>
                </div>
                <h3 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.03em] leading-[1.12] text-ink">
                  {stop.role}
                </h3>
                <div className="flex items-center gap-2.5 pt-1">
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
                    <p className="text-[14.5px] font-semibold text-ink/90 leading-snug">
                      {stop.org}
                    </p>
                    <p className="text-[12px] text-ink-soft">{stop.location}</p>
                  </div>
                </div>
                <p className="text-[14px] text-ink-soft leading-relaxed pt-0.5">
                  {stop.summary}
                </p>
                {stop.extraPoint && (
                  <p className="mt-2 pl-3 border-l border-ink/25 text-[13.5px] leading-relaxed text-ink-soft">
                    {stop.extraPoint}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
