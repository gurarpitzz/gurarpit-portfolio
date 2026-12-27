"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const SPRITE_COUNT = 16;
const SPRITE_PATHS = Array.from(
  { length: SPRITE_COUNT },
  (_, i) => `/footer/crowd/walker-${String(i + 1).padStart(2, "0")}.webp`
);

const EXPLORE_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Research", href: "#research" },
  { label: "In the Field", href: "#moments" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

interface Walker {
  spriteIdx: number;
  layer: 0 | 1;
  w: number;
  h: number;
  baseline: number; // top Y coordinate matching Aswin's exact formula
  speed: number;
  phase: number;
  direction: 1 | -1;
}

export default function FooterCrowd() {
  const stageRef = useRef<HTMLButtonElement | null>(null);
  const backRef = useRef<HTMLCanvasElement | null>(null);
  const frontRef = useRef<HTMLCanvasElement | null>(null);
  const portraitRef = useRef<HTMLImageElement | null>(null);
  const descId = useId();

  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [ready, setReady] = useState(false);

  const stateRef = useRef({
    paused: false,
    reduced: false,
    sync: () => {},
  });

  useEffect(() => {
    stateRef.current.paused = paused;
    stateRef.current.reduced = reduced;
    stateRef.current.sync();
  }, [paused, reduced]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    const backCanvas = backRef.current;
    const frontCanvas = frontRef.current;
    const portrait = portraitRef.current;
    const ctrl = stateRef.current;
    if (!stage || !backCanvas || !frontCanvas || !portrait) return;

    const ctxBack = backCanvas.getContext("2d");
    const ctxFront = frontCanvas.getContext("2d");
    if (!ctxBack || !ctxFront) return;
    const contexts = [ctxBack, ctxFront];
    const canvases = [backCanvas, frontCanvas];

    let images: HTMLImageElement[] = [];
    let fetchStarted = false;
    let cancelled = false;
    let loaded = false;
    let inView = false;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let elapsed = 0;
    let lastTs = 0;
    let rafId = 0;
    let padX = 180;
    let spanX = 1600;
    let walkers: Walker[] = [];

    const hash = (seed: number) => {
      const v = 43758.5453 * Math.sin(127.1 * seed + 311.7);
      return v - Math.floor(v);
    };

    const draw = () => {
      contexts.forEach((ctx) => {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, width, height);
      });

      for (const wk of walkers) {
        const img = images[wk.spriteIdx];
        if (!img || !img.complete || img.naturalWidth === 0) continue;

        const progress = wk.phase + (elapsed * wk.speed) / 10;
        const frac = progress - Math.floor(progress);
        const x = (wk.direction === 1 ? frac : 1 - frac) * spanX - padX;
        const bob =
          (1 - Math.cos((elapsed * wk.speed + 10 * wk.phase) * Math.PI * 4)) * 5;

        const ctx = contexts[wk.layer];
        ctx.save();
        ctx.translate(x, wk.baseline - bob);
        ctx.scale(wk.direction, 1);
        ctx.drawImage(img, -wk.w / 2, 0, wk.w, wk.h);
        ctx.restore();
      }
    };

    const tick = (ts: number) => {
      if (lastTs) {
        elapsed += Math.min((ts - lastTs) / 1000, 0.05);
      }
      lastTs = ts;
      draw();
      rafId = requestAnimationFrame(tick);
    };

    const sync = () => {
      cancelAnimationFrame(rafId);
      rafId = 0;
      lastTs = 0;
      if (loaded && !cancelled) {
        draw();
        if (inView && !document.hidden && !ctrl.paused && !ctrl.reduced) {
          rafId = requestAnimationFrame(tick);
        }
      }
    };

    ctrl.sync = sync;

    const layout = () => {
      if (!loaded || cancelled) return;
      const cw = stage.clientWidth;
      const ch = stage.clientHeight;
      if (cw === 0 || ch === 0 || (cw === width && ch === height)) return;

      width = cw;
      height = ch;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const portraitH = portrait.getBoundingClientRect().height || ch * 0.9;

      canvases.forEach((c) => {
        c.width = Math.round(width * dpr);
        c.height = Math.round(height * dpr);
      });

      // Exact dense street crowd proportions reverse-engineered from aswinpanengal.me
      const isDesktop = width >= 600;
      const scaleN = Math.min(1, portraitH / 310);
      const widthScale = width / (1440 * scaleN);
      const counts = isDesktop
        ? [25, 16]
        : [Math.max(10, Math.round(25 * widthScale)), Math.max(7, Math.round(16 * widthScale))];
      const total = counts[0] + counts[1];

      walkers = Array.from({ length: total }, (_, i) => {
        const isFront = i >= counts[0];
        const idxInLayer = isFront ? i - counts[0] : i;
        const layerCount = isFront ? counts[1] : counts[0];
        const spriteIdx = (i * 7 + (isFront ? 5 : 1)) % SPRITE_COUNT;
        const img = images[spriteIdx];
        const aspect =
          img && img.naturalHeight > 0 ? img.naturalWidth / img.naturalHeight : 0.62;

        // Slightly taller back-row heads align with Gurarpit's shoulders/chest;
        // tall front-row pedestrians cross his waist and legs without covering his face
        const targetH = (isFront ? 255 + 32 * hash(i + 8) : 185 + 35 * hash(i + 8)) * scaleN;
        const targetW = Math.min(targetH * aspect, targetH * 0.85);

        const topY = isFront
          ? ch - targetH + 32 * scaleN + 16 * hash(i + 4)
          : ch - portraitH + 10 + 26 * hash(i + 4);

        const speed = (isFront ? 1.05 : 0.7) * (0.88 + 0.24 * hash(i + 97));
        const direction: 1 | -1 = isFront ? -1 : 1;
        const phase = (idxInLayer + 0.85 * hash(i + 41)) / layerCount;

        return {
          spriteIdx,
          layer: (isFront || idxInLayer % 4 === 0 ? (isFront ? 1 : 0) : 0) as 0 | 1,
          w: targetW,
          h: targetH,
          baseline: topY,
          speed,
          phase,
          direction,
        };
      }).sort((a, b) => a.baseline - b.baseline);

      padX = Math.max(120, ...walkers.map((w) => w.w));
      spanX = width + 2 * padX;
      sync();
    };

    const startLoadingSprites = () => {
      if (fetchStarted || cancelled) return;
      fetchStarted = true;
      images = SPRITE_PATHS.map((src) => {
        const img = new Image();
        img.decoding = "async";
        img.src = src;
        return img;
      });
      Promise.all(images.map((img) => img.decode().catch(() => {}))).then(() => {
        if (cancelled) return;
        loaded = true;
        layout();
        setReady(true);
      });
    };

    const loadIo = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          startLoadingSprites();
          loadIo.disconnect();
        }
      },
      { rootMargin: "500px" }
    );
    loadIo.observe(stage);

    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? false;
        if (inView) startLoadingSprites();
        sync();
      },
      { rootMargin: "80px" }
    );
    io.observe(stage);

    const ro = new ResizeObserver(layout);
    ro.observe(stage);
    document.addEventListener("visibilitychange", sync);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      loadIo.disconnect();
      io.disconnect();
      ro.disconnect();
      ctrl.sync = () => {};
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.dispatchEvent(new Event("hero-replay"));
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <footer className="site-footer">
      {/* Top Black Editorial Band */}
      <div className="editorial-wrap grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 pb-2">
        <div className="md:col-span-4 space-y-2.5">
          <h2 className="text-[28px] font-bold tracking-[-0.04em] leading-none text-[#f8f7f4]">
            {PROFILE.firstName}.
          </h2>
          <p className="text-[13px] text-[#b5b5b5] max-w-[26ch] leading-relaxed">
            {PROFILE.footerRole}
          </p>
        </div>

        <div className="md:col-span-5 space-y-3">
          <p className="text-[12px] text-[#b5b5b5] font-medium">Explore</p>
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-6 gap-y-2 text-[13.5px] font-medium"
          >
            {EXPLORE_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[#f8f7f4] hover:opacity-75 transition-opacity"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="md:col-span-3 space-y-2 md:text-right">
          <p className="text-[12px] text-[#b5b5b5] font-medium">Get in touch</p>
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-1 text-[13.5px] font-medium text-[#f8f7f4] hover:opacity-75 transition-opacity"
          >
            {PROFILE.email}
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <p className="text-[11px] text-[#b5b5b5] pt-0.5">
            © 2026 {PROFILE.fullName}
          </p>
        </div>
      </div>

      {/* Finale: Heading + Exact Proportional Crowd Stage + Caption */}
      <div className="footer-finale">
        <div className="footer-finale-heading editorial-wrap">
          <p>See you around.</p>
          <a
            href="#top"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 text-[12px] text-[#f8f7f4] hover:opacity-75 transition-opacity shrink-0"
          >
            Back to top <ArrowUp size={15} />
          </a>
        </div>

        <p id={descId} className="sr-only">
          Dense illustrated black-and-white editorial crowd of Indian street pedestrians
          walking in both directions. Standing calmly in the center is Gurarpit Singh, a
          young Sikh man in a deep maroon Patiala Shahi turban, neatly groomed black beard,
          plain black t-shirt, relaxed black trousers, and a steel kara. People pass both
          behind and in front of him. Click to pause or resume the animation.
        </p>

        <button
          ref={stageRef}
          type="button"
          disabled={reduced}
          onClick={() => setPaused((p) => !p)}
          title={paused ? "Click to resume animation" : "Click to pause animation"}
          aria-label={
            paused ? "GURARPIT. Resume crowd animation" : "GURARPIT. Pause crowd animation"
          }
          aria-describedby={descId}
          aria-pressed={paused || reduced}
          data-ready={ready}
          className="footer-crowd-scene"
        >
          <span className="footer-crowd-name" aria-hidden="true">
            GURARPIT.
          </span>

          <canvas
            ref={backRef}
            className="footer-crowd-layer footer-crowd-back"
            aria-hidden="true"
          />

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={portraitRef}
            src="/footer/gurarpit-standing.webp"
            alt=""
            width={263}
            height={820}
            className="footer-crowd-portrait"
            loading="lazy"
            decoding="async"
          />

          <canvas
            ref={frontRef}
            className="footer-crowd-layer footer-crowd-front"
            aria-hidden="true"
          />
        </button>

        <div className="footer-scene-bottom editorial-wrap">
          <small className="text-[10px] text-[#b5b5b5]">
            Finally, some traffic on my website.
          </small>
        </div>
      </div>
    </footer>
  );
}
