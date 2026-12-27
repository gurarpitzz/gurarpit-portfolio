"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, Maximize2, X } from "lucide-react";
import { RESEARCH_ITEMS } from "@/data/portfolio";
import ResearchSketch from "@/components/ui/ResearchSketches";

interface LightboxCert {
  src: string;
  alt: string;
  caption: string;
}

export default function ResearchSection() {
  const [activeCert, setActiveCert] = useState<LightboxCert | null>(null);

  useEffect(() => {
    if (!activeCert) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveCert(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeCert]);

  return (
    <section id="research" className="border-t border-ink/15 py-24 sm:py-32">
      <div className="editorial-wrap space-y-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <h2 className="text-[clamp(40px,5.2vw,66px)] font-semibold tracking-[-0.045em] leading-[0.96] text-ink">
            Research, Patent <br className="hidden sm:block" />
            &amp; Peer Review.
          </h2>
          <p className="text-[15px] text-ink-soft max-w-[30ch] leading-relaxed">
            Manuscripts verified with C++20 and Lean 4.16.0 proofs, an Indian
            patent filing, and IEEE Access reviews.
          </p>
        </div>

        <div className="divide-y divide-line border-t border-b border-line">
          {RESEARCH_ITEMS.map((item) => {
            const hasCerts = item.thumbnails && item.thumbnails.length > 0;
            return (
              <article
                key={item.id}
                className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                <div className="lg:col-span-3 space-y-2">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-[11px] font-semibold ${
                      item.kind === "patent"
                        ? "bg-maroon text-white"
                        : "bg-surface border border-line text-ink"
                    }`}
                  >
                    {item.badge}
                  </span>
                  <p className="text-[12px] text-ink-soft font-medium">
                    {item.date}
                  </p>
                  {!hasCerts && item.links.length > 0 && (
                    <div className="hidden lg:flex flex-wrap gap-2 pt-3">
                      {item.links.map((lk) => (
                        <a
                          key={lk.label}
                          href={lk.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="wave-target inline-flex items-center gap-1 text-[12px] font-semibold px-3.5 py-1.5 rounded-full border border-ink/25 hover:border-ink transition-colors"
                        >
                          <span className="wave-window">
                            <span className="wave-glyph" data-char={lk.label}>
                              {lk.label}
                            </span>
                          </span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                <div
                  className={`${
                    hasCerts ? "lg:col-span-4" : "lg:col-span-5"
                  } space-y-3`}
                >
                  <h3 className="text-[20px] sm:text-[23px] font-semibold tracking-[-0.03em] leading-[1.2] text-ink">
                    {item.title}
                  </h3>
                  <p className="text-[13px] font-medium text-ink-soft">
                    {item.venue}
                  </p>
                  <p className="text-[14.5px] leading-[1.6] text-ink/80 max-w-[60ch]">
                    {item.summary}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {item.metrics.map((m) => (
                      <span
                        key={m}
                        className="px-2.5 py-1 rounded-[5px] bg-surface border border-line text-[11.5px] font-medium text-ink"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                  {!hasCerts && item.links.length > 0 && (
                    <div className="flex lg:hidden flex-wrap gap-2 pt-2">
                      {item.links.map((lk) => (
                        <a
                          key={lk.label}
                          href={lk.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="wave-target inline-flex items-center gap-1 text-[12px] font-semibold px-3.5 py-1.5 rounded-full border border-ink/25 hover:border-ink transition-colors"
                        >
                          <span className="wave-window">
                            <span className="wave-glyph" data-char={lk.label}>
                              {lk.label}
                            </span>
                          </span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                {/* Large readable certificate showcase OR animated editorial SVG sketch */}
                {hasCerts ? (
                  <div className="lg:col-span-5 flex flex-col gap-4">
                    <button
                      type="button"
                      onClick={() => setActiveCert(item.thumbnails![0])}
                      aria-label={`Enlarge ${item.thumbnails![0].alt}`}
                      className="group relative w-full rounded-xl overflow-hidden border border-ink/15 bg-white shadow-[0_14px_36px_rgba(20,20,20,0.08)] hover:border-ink transition-all cursor-zoom-in text-left"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.thumbnails![0].src}
                        alt={item.thumbnails![0].alt}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-auto object-contain transition-transform duration-500 ease-editorial group-hover:scale-[1.02]"
                      />
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#141414] text-white text-[11px] font-semibold shadow-md">
                        <Maximize2 className="w-3 h-3" /> Inspect full size
                      </span>
                    </button>

                    {item.thumbnails!.length > 1 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        {item.thumbnails!.slice(1).map((thumb) => (
                          <button
                            key={thumb.src}
                            type="button"
                            onClick={() => setActiveCert(thumb)}
                            aria-label={`Enlarge ${thumb.alt}`}
                            className="group relative aspect-[4/3] rounded-xl overflow-hidden border border-ink/15 bg-white shadow-[0_8px_22px_rgba(20,20,20,0.06)] hover:border-ink transition-all cursor-zoom-in"
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={thumb.src}
                              alt={thumb.alt}
                              loading="lazy"
                              decoding="async"
                              className="w-full h-full object-cover transition-transform duration-500 ease-editorial group-hover:scale-[1.04]"
                            />
                            <span className="absolute bottom-2 right-2 w-7 h-7 rounded-full bg-[#141414] text-white shadow-md grid place-items-center">
                              <Maximize2 className="w-3 h-3" />
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="lg:col-span-4 flex lg:justify-end">
                    <ResearchSketch id={item.id} />
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>

      {/* Full-Resolution Certificate Lightbox */}
      {activeCert && (
        <div
          className="fixed inset-0 z-[135] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setActiveCert(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeCert.alt}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[1000px] flex flex-col gap-4"
          >
            <button
              type="button"
              onClick={() => setActiveCert(null)}
              aria-label="Close certificate preview"
              className="self-end w-11 h-11 rounded-full bg-white text-black shadow-lg grid place-items-center hover:bg-neutral-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="rounded-2xl overflow-hidden bg-white shadow-2xl flex items-center justify-center max-h-[78vh]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeCert.src}
                alt={activeCert.alt}
                className="max-h-[78vh] w-auto object-contain"
              />
            </div>
            <p className="text-white/85 text-[14px] text-center">
              {activeCert.caption}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
