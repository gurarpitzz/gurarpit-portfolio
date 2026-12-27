"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, FileText, X, ChevronLeft, ChevronRight, Play } from "lucide-react";
import { PROJECTS, PROFILE, type ProjectItem } from "@/data/portfolio";

export default function FeaturedProjects() {
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const [galleryIdx, setGalleryIdx] = useState(0);
  const [playYoutube, setPlayYoutube] = useState(false);

  useEffect(() => {
    if (!selected) return;
    setGalleryIdx(0);
    setPlayYoutube(false);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  const handleLean = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const lean = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    e.currentTarget.style.setProperty("--folder-lean", `${lean.toFixed(2)}deg`);
  };

  const resetLean = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.style.setProperty("--folder-lean", "0deg");
  };

  return (
    <section id="projects" className="py-12 sm:py-24 editorial-wrap">
      <div className="rounded-[20px] border border-ink px-4 sm:px-10 lg:px-14 py-10 sm:py-20 bg-canvas">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8">
          <div className="space-y-5">
            <h2 className="text-[clamp(44px,6vw,78px)] font-semibold tracking-[-0.048em] leading-[0.94] text-ink">
              Featured <br />
              Projects
            </h2>
            <p className="text-[15px] text-ink-soft max-w-[44ch] leading-relaxed">
              Applied AI systems, formal verification, and production builds.
              Open a folder to explore a case study, photos, or demo.
            </p>
          </div>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="wave-target inline-flex items-center gap-1.5 self-start sm:self-center text-[13px] font-medium px-4 py-2 rounded-full border border-line hover:border-ink transition-colors"
          >
            <span className="wave-window">
              <span className="wave-glyph" data-char="GitHub">
                GitHub
              </span>
            </span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* 3-Column Interactive 3D Manila Folder Grid with Pointer Lean */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 mt-12 max-w-[380px] mx-auto md:max-w-none">
          {PROJECTS.map((project) => (
            <div key={project.id} className="flex flex-col">
              <button
                type="button"
                onClick={() => setSelected(project)}
                onPointerMove={handleLean}
                onPointerLeave={resetLean}
                aria-label={`Open ${project.title} project folder`}
                className="folder-scene text-left w-full focus-visible:outline-none group active:scale-[0.985] transition-transform duration-150"
              >
                <div className="folder-inner">
                  {/* Back folder silhouette with tab */}
                  <div className="folder-back" />

                  {/* Peeking paper 1: metric overview (tilts CCW) */}
                  <div className="folder-paper folder-paper-back">
                    <div className="flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.06em] uppercase text-ink-soft">
                      <FileText className="w-3 h-3 shrink-0" />
                      <span className="truncate">{project.snippetLabel}</span>
                    </div>
                    <p className="text-[12px] font-semibold text-ink leading-snug">
                      {project.snippetLine}
                    </p>
                    <div className="mt-auto space-y-1.5 opacity-30">
                      <div className="h-1.5 w-3/4 rounded-full bg-ink" />
                      <div className="h-1.5 w-1/2 rounded-full bg-ink" />
                    </div>
                  </div>

                  {/* Peeking paper 2: real photo preview or benchmark card (rises highest CW) */}
                  <div className="folder-paper folder-paper-preview">
                    {project.previewImage ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={project.previewImage}
                        alt={project.previewAlt || project.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-center rounded-[6px]"
                      />
                    ) : (
                      <div className="w-full h-full rounded-[6px] bg-ink text-canvas p-3.5 flex flex-col justify-between">
                        <span className="text-[9.5px] font-mono uppercase tracking-[0.08em] text-canvas/60">
                          {project.snippetLabel}
                        </span>
                        <div className="space-y-1">
                          <p className="text-[19px] font-semibold tracking-[-0.03em] leading-none">
                            {project.metrics[0]?.value}
                          </p>
                          <p className="text-[10px] text-canvas/70 leading-tight">
                            {project.metrics[0]?.label} · {project.metrics[2]?.value}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Peeking paper 3: Details & source sheet */}
                  <div className="folder-paper folder-paper-front">
                    <div className="flex items-center gap-1.5 text-[10px] font-medium text-ink-soft">
                      <FileText className="w-3 h-3" />
                      <span>Details &amp; source</span>
                    </div>
                  </div>

                  {/* Frosted front cover */}
                  <div className="folder-front">
                    <div className="flex items-end justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[11px] font-medium text-ink-soft mb-1">
                          {project.folderSubtitle}
                        </p>
                        <h3 className="text-[20px] sm:text-[22px] font-semibold tracking-[-0.03em] leading-tight text-ink truncate">
                          {project.title}
                        </h3>
                      </div>

                      <span className="w-9 h-9 rounded-[9px] bg-ink text-canvas flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </button>

              {/* Caption beneath folder */}
              <div className="flex items-center justify-between gap-3 mt-3 px-1 text-[12px]">
                <span className="text-ink-soft truncate">
                  {project.categoryLabel}
                </span>
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  className="wave-target inline-flex items-center gap-1 font-semibold text-ink hover:opacity-75 transition-opacity shrink-0"
                >
                  <span className="wave-window">
                    <span className="wave-glyph" data-char={project.actionLabel}>
                      {project.actionLabel}
                    </span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-[120] bg-ink/55 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          onClick={() => setSelected(null)}
        >
          <article
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            className="w-full max-w-[860px] max-h-[92dvh] overflow-y-auto rounded-[22px] bg-canvas text-ink border border-ink/20 shadow-[0_32px_90px_rgba(0,0,0,0.35)] p-5 sm:p-10 space-y-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-line pb-6">
              <div className="space-y-2">
                <p className="text-[12px] font-medium text-ink-soft">
                  {selected.folderSubtitle} · {selected.year} · {selected.status}
                </p>
                <h3
                  id="case-study-title"
                  className="text-[clamp(28px,4vw,42px)] font-semibold tracking-[-0.04em] leading-none"
                >
                  {selected.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close case study"
                className="w-10 h-10 rounded-full border border-line flex items-center justify-center hover:bg-surface transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-[16px] sm:text-[17px] leading-[1.6] text-ink/90">
              {selected.summary}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {selected.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl bg-surface border border-line p-4"
                >
                  <p className="text-[11px] font-medium text-ink-soft">
                    {m.label}
                  </p>
                  <p className="text-[18px] sm:text-[20px] font-semibold tracking-[-0.03em] mt-1 text-ink">
                    {m.value}
                  </p>
                </div>
              ))}
            </div>

            {selected.gallery.length > 0 && (
              <div className="space-y-3">
                <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-line bg-surface">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={selected.gallery[galleryIdx].src}
                    alt={selected.gallery[galleryIdx].alt}
                    className="w-full h-full object-cover object-top"
                  />
                  {selected.gallery.length > 1 && (
                    <div className="absolute inset-x-0 bottom-0 pt-10 pb-3 px-3 bg-gradient-to-t from-black/70 to-transparent flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() =>
                          setGalleryIdx(
                            (i) =>
                              (i - 1 + selected.gallery.length) %
                              selected.gallery.length
                          )
                        }
                        aria-label="Previous image"
                        className="w-9 h-9 rounded-full bg-black/85 text-white flex items-center justify-center hover:bg-black shadow-md"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-black/85 text-white shadow-md">
                        {galleryIdx + 1} / {selected.gallery.length}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setGalleryIdx((i) => (i + 1) % selected.gallery.length)
                        }
                        aria-label="Next image"
                        className="w-9 h-9 rounded-full bg-black/85 text-white flex items-center justify-center hover:bg-black shadow-md"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
                <p className="text-[12px] text-ink-soft">
                  {selected.gallery[galleryIdx].caption}
                </p>
              </div>
            )}

            {selected.youtubeEmbedId && (
              <div className="space-y-3">
                <p className="text-[12px] font-semibold text-ink">
                  Watch the live pitch (IHFC IIT Delhi × Google for Developers)
                </p>
                <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden border border-line bg-black">
                  {playYoutube ? (
                    <iframe
                      src={`https://www.youtube.com/embed/${selected.youtubeEmbedId}?autoplay=1&rel=0`}
                      title="VibroBraille Pitch Video"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full border-0"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setPlayYoutube(true)}
                      className="relative w-full h-full flex items-center justify-center group"
                    >
                      {selected.videoPoster && (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={selected.videoPoster}
                          alt="Play VibroBraille pitch video"
                          className="w-full h-full object-cover opacity-80 group-hover:opacity-65 transition-opacity"
                        />
                      )}
                      <span className="absolute w-16 h-16 rounded-full bg-canvas text-ink flex items-center justify-center shadow-xl group-hover:scale-105 transition-transform">
                        <Play className="w-6 h-6 ml-0.5 fill-current" />
                      </span>
                    </button>
                  )}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
              <section className="space-y-2 border-t border-line pt-4">
                <h4 className="text-[13px] font-semibold text-ink">
                  The challenge
                </h4>
                <p className="text-[13.5px] leading-[1.6] text-ink-soft">
                  {selected.challenge}
                </p>
              </section>
              <section className="space-y-2 border-t border-line pt-4">
                <h4 className="text-[13px] font-semibold text-ink">
                  My approach
                </h4>
                <p className="text-[13.5px] leading-[1.6] text-ink-soft">
                  {selected.approach}
                </p>
              </section>
              <section className="space-y-2 border-t border-line pt-4">
                <h4 className="text-[13px] font-semibold text-ink">
                  The impact
                </h4>
                <p className="text-[13.5px] leading-[1.6] text-ink-soft">
                  {selected.impact}
                </p>
              </section>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-t border-line pt-6">
              <div className="flex flex-wrap gap-1.5">
                {selected.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-[5px] bg-surface border border-line text-[12px] font-medium text-ink"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-2.5 shrink-0">
                {selected.links.map((lk) => (
                  <a
                    key={lk.label}
                    href={lk.href}
                    target={lk.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      lk.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[12px] font-semibold transition-opacity hover:opacity-85 ${
                      lk.primary
                        ? "bg-ink text-canvas"
                        : "border border-ink text-ink"
                    }`}
                  >
                    {lk.label} <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                ))}
              </div>
            </div>
          </article>
        </div>
      )}
    </section>
  );
}
