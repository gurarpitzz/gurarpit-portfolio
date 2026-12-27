"use client";

import React, { useEffect, useState } from "react";
import { Play, ArrowUpRight, X, ChevronLeft, ChevronRight } from "lucide-react";
import { MOMENTS_GALLERY, type MomentItem } from "@/data/portfolio";

export default function MomentsGallery() {
  const [active, setActive] = useState<MomentItem | null>(null);
  const [playingId, setPlayingId] = useState<string | null>(null);

  const photoItems = MOMENTS_GALLERY.filter((m) => m.type === "photo");

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowRight") {
        const idx = photoItems.findIndex((p) => p.id === active.id);
        if (idx >= 0) setActive(photoItems[(idx + 1) % photoItems.length]);
      }
      if (e.key === "ArrowLeft") {
        const idx = photoItems.findIndex((p) => p.id === active.id);
        if (idx >= 0)
          setActive(
            photoItems[(idx - 1 + photoItems.length) % photoItems.length]
          );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, photoItems]);

  return (
    <section id="moments" className="border-t border-ink/15 py-24 sm:py-32">
      <div className="editorial-wrap space-y-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <h2 className="text-[clamp(40px,5.2vw,66px)] font-semibold tracking-[-0.045em] leading-[0.96] text-ink">
            On Stage &amp; <br className="hidden sm:block" />
            In the Field.
          </h2>
          <p className="text-[15px] text-ink-soft max-w-[30ch] leading-relaxed">
            Talks, live demos, school pilots, and national hackathons—straight
            from my LinkedIn archive.
          </p>
        </div>

        {/* Intentional Asymmetric Editorial Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5 auto-rows-[220px] sm:auto-rows-[250px]">
          {MOMENTS_GALLERY.map((item) => {
            const spanClass =
              item.span === "hero"
                ? "md:col-span-2 lg:col-span-8 row-span-1 sm:row-span-2"
                : item.span === "tall"
                ? "lg:col-span-4 row-span-2"
                : item.span === "wide"
                ? "md:col-span-2 lg:col-span-6 row-span-1"
                : "lg:col-span-3 row-span-1";

            const isPlaying = playingId === item.id && item.type === "youtube";

            return (
              <figure
                key={item.id}
                className={`relative rounded-[16px] overflow-hidden border border-line bg-surface group ${spanClass}`}
              >
                {isPlaying && item.youtubeId ? (
                  <iframe
                    src={`https://www.youtube.com/embed/${item.youtubeId}?autoplay=1&rel=0`}
                    title={item.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full border-0 bg-black"
                  />
                ) : (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      decoding="async"
                      className={`w-full h-full transition-transform duration-700 ease-editorial group-hover:scale-[1.03] ${
                        item.id === "ihfc-video"
                          ? "object-contain bg-[#141414]"
                          : item.id === "adobe-ignite"
                          ? "object-cover object-center"
                          : "object-cover object-top"
                      }`}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent pointer-events-none"
                    />

                    {/* Click handler overlay */}
                    {item.type === "youtube" ? (
                      <button
                        type="button"
                        onClick={() => setPlayingId(item.id)}
                        aria-label={`Play video: ${item.title}`}
                        className="absolute inset-0 flex items-center justify-center z-10"
                      >
                        <span className="w-16 h-16 rounded-full bg-canvas text-ink flex items-center justify-center shadow-2xl group-hover:scale-105 transition-transform">
                          <Play className="w-6 h-6 ml-0.5 fill-current" />
                        </span>
                      </button>
                    ) : item.type === "linkedin-video" && item.externalHref ? (
                      <a
                        href={item.externalHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Watch on LinkedIn: ${item.title}`}
                        className="absolute inset-0 z-10"
                      />
                    ) : (
                      <button
                        type="button"
                        onClick={() => setActive(item)}
                        aria-label={`View photo: ${item.title}`}
                        className="absolute inset-0 z-10 cursor-zoom-in"
                      />
                    )}

                    {/* Top-right subtle badge */}
                    <div className="absolute top-3.5 right-3.5 z-20 pointer-events-none flex items-center gap-1.5">
                      <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-sm text-[11px] font-medium text-white">
                        {item.date}
                      </span>
                      {item.type === "linkedin-video" && (
                        <span className="w-7 h-7 rounded-full bg-white text-black flex items-center justify-center">
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      )}
                    </div>

                    {/* Caption overlay */}
                    <figcaption className="absolute inset-x-0 bottom-0 p-4 sm:p-5 z-20 pointer-events-none text-white">
                      <p className="text-[15px] sm:text-[17px] font-semibold tracking-[-0.02em] leading-snug">
                        {item.title}
                      </p>
                      <p className="text-[12px] text-white/75 mt-0.5 line-clamp-1">
                        {item.subtitle}
                      </p>
                    </figcaption>
                  </>
                )}
              </figure>
            );
          })}
        </div>
      </div>

      {/* Keyboard-Accessible Lightbox */}
      {active && (
        <div
          className="fixed inset-0 z-[130] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setActive(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={active.title}
            className="relative w-full max-w-[960px] flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Close lightbox"
              className="self-end w-11 h-11 rounded-full bg-white text-black shadow-lg flex items-center justify-center hover:bg-neutral-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative rounded-2xl overflow-hidden bg-black flex items-center justify-center max-h-[72vh]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={active.src}
                alt={active.alt}
                className="max-h-[72vh] w-auto object-contain"
              />
              <button
                type="button"
                aria-label="Previous photo"
                onClick={() => {
                  const idx = photoItems.findIndex((p) => p.id === active.id);
                  setActive(
                    photoItems[(idx - 1 + photoItems.length) % photoItems.length]
                  );
                }}
                className="absolute left-3 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                aria-label="Next photo"
                onClick={() => {
                  const idx = photoItems.findIndex((p) => p.id === active.id);
                  setActive(photoItems[(idx + 1) % photoItems.length]);
                }}
                className="absolute right-3 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="text-white space-y-1 px-1">
              <p className="text-[18px] font-semibold tracking-[-0.02em]">
                {active.title}{" "}
                <span className="text-white/55 font-normal text-[14px]">
                  · {active.date}
                </span>
              </p>
              <p className="text-[14px] text-white/75 leading-relaxed">
                {active.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
