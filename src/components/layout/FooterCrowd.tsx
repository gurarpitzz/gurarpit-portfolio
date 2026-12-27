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
  const [visitors, setVisitors] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    const key = "gs_unique_visitor_v1";
    let alreadyCounted = false;
    try {
      alreadyCounted = window.localStorage.getItem(key) === "1";
    } catch {
      alreadyCounted = false;
    }

    fetch("/api/visitors.php", {
      method: alreadyCounted ? "GET" : "POST",
      cache: "no-store",
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled) return;
        const parsed =
          data && typeof data.count === "number" && Number.isFinite(data.count)
            ? Math.max(1000, Math.floor(data.count))
            : null;
        if (parsed !== null) {
          setVisitors(parsed);
          try {
            window.localStorage.setItem(key, "1");
          } catch {
            // ignore storage errors
          }
        } else {
          setVisitors(1001);
        }
      })
      .catch(() => {
        if (!cancelled) setVisitors(1001);
      });

    return () => {
      cancelled = true;
    };
  }, []);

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
      const dprCheck = portrait.getBoundingClientRect().height;
      void dprCheck;

      canvases.forEach((c) => {
        c.width = Math.round(width * dpr);
        c.height = Math.round(height * dpr);
      });

      // Scale walkers directly to full stage height `ch` (no 310px cap)
      // so the crowd spans ~92-96% of the white band on every viewport
      const isDesktop = width >= 600;
      const counts = isDesktop ? [22, 15] : [11, 8];
      const total = counts[0] + counts[1];

      walkers = Array.from({ length: total }, (_, i) => {
        const isFront = i >= counts[0];
        const idxInLayer = isFront ? i - counts[0] : i;
        const layerCount = isFront ? counts[1] : counts[0];
        const spriteIdx = (i * 7 + (isFront ? 5 : 1)) % SPRITE_COUNT;
        const img = images[spriteIdx];
        const aspect =
          img && img.naturalHeight > 0 ? img.naturalWidth / img.naturalHeight : 0.62;

        // Back-row walkers (layer 0, BEHIND Gurarpit) fill the skyline at 14%-26%
        // so the top of GURARPIT. peeks subtly between heads without ever swallowing his face;
        // tall front-row pedestrians (layer 1, IN FRONT) glide across his chest/torso/legs (33%-45% down)
        const targetH = isFront
          ? ch * (0.64 + 0.12 * hash(i + 8))
          : ch * (0.58 + 0.12 * hash(i + 8));
        const targetW = Math.min(targetH * aspect, targetH * 0.84);

        const topY = isFront
          ? ch - targetH + targetH * (0.12 + 0.08 * hash(i + 4))
          : ch * (0.14 + 0.12 * hash(i + 4));

        const speed = (isFront ? 1.05 : 0.7) * 0.75 * (0.88 + 0.24 * hash(i + 97));
        const direction: 1 | -1 = isFront ? -1 : 1;
        const phase = (idxInLayer + 0.55 * hash(i + 41)) / layerCount;

        // Strictly separate back row behind Gurarpit & front row in front of him
        // so his maroon turban, face & beard stay calmly visible on both desktop and phone
        return {
          spriteIdx,
          layer: (isFront ? 1 : 0) as 0 | 1,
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
      <div className="footer-top editorial-wrap">
        <div className="footer-identity">
          <h2>{PROFILE.firstName}.</h2>
          <p>{PROFILE.footerRole}</p>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          <p>Explore</p>
          <div>
            {EXPLORE_LINKS.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </div>
        </nav>

        <div className="footer-contact">
          <p>Get in touch</p>
          <a href={`mailto:${PROFILE.email}`}>
            {PROFILE.email}
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
          </a>
          <span>© 2026 {PROFILE.fullName}</span>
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
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <small className="text-[10px] text-[#b5b5b5]">
              Finally, some traffic on my website.
            </small>
            <span
              className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-white/15 bg-white/[0.06] font-mono text-[10.5px] text-[#e8e7e3] tabular-nums"
              aria-live="polite"
            >
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-full bg-emerald-400"
              />
              <span>{(visitors ?? 1000).toLocaleString("en-US")}</span>
              <span className="text-[#a8a8a3]">unique visitors</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
