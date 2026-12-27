"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import HeroCodeBackdrop from "@/components/ui/HeroCodeBackdrop";

function BracketMark({ side }: { side: "open" | "close" }) {
  if (side === "open") {
    return (
      <span
        className="hero-code-mark hero-code-open inline-flex items-center shrink-0"
        aria-hidden="true"
      >
        <svg
          viewBox="20 0 110 160"
          fill="none"
          stroke="currentColor"
          strokeWidth="16"
          strokeLinecap="square"
          strokeLinejoin="miter"
          focusable="false"
        >
          <path opacity="0.16" d="M105 30 48 80 105 130" transform="translate(5 6)" />
          <path d="M105 30 48 80 105 130" />
        </svg>
      </span>
    );
  }
  return (
    <span
      className="hero-code-mark hero-code-close inline-flex items-center shrink-0"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 180 160"
        fill="none"
        stroke="currentColor"
        strokeWidth="16"
        strokeLinecap="square"
        strokeLinejoin="miter"
        focusable="false"
      >
        <path
          opacity="0.16"
          d="M65 30 25 130M100 30 157 80 100 130"
          transform="translate(5 6)"
        />
        <path d="M65 30 25 130M100 30 157 80 100 130" />
      </svg>
    </span>
  );
}

export default function HeroAbout() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const journeyRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const heroAnchorRef = useRef<HTMLDivElement | null>(null);
  const bioAnchorRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);

  // Typing role tagline cycle
  const [tagIdx, setTagIdx] = useState(0);
  const [displayed, setDisplayed] = useState(PROFILE.taglines[0]);
  const [phase, setPhase] = useState<"hold" | "erase" | "type">("hold");

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setDisplayed(PROFILE.taglines[0]);
      return;
    }
    const target = PROFILE.taglines[tagIdx];
    let t: ReturnType<typeof setTimeout>;
    if (phase === "hold") {
      t = setTimeout(() => setPhase("erase"), 2400);
    } else if (phase === "erase") {
      if (displayed.length > 0) {
        t = setTimeout(() => setDisplayed((s) => s.slice(0, -1)), 22);
      } else {
        setTagIdx((i) => (i + 1) % PROFILE.taglines.length);
        setPhase("type");
      }
    } else {
      if (displayed.length < target.length) {
        t = setTimeout(
          () => setDisplayed(target.slice(0, displayed.length + 1)),
          36
        );
      } else {
        setPhase("hold");
      }
    }
    return () => clearTimeout(t);
  }, [displayed, phase, tagIdx]);

  // Hero display headline 3D roll-in + bracket rotation
  useEffect(() => {
    const heading = titleRef.current;
    if (!heading) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const marks = Array.from(
      heading.querySelectorAll<SVGElement>(".hero-code-mark svg")
    );
    const words = Array.from(
      heading.querySelectorAll<HTMLElement>(".hero-word")
    );

    const play = () => {
      marks.forEach((svg, idx) => {
        svg.animate(
          [
            { transform: `rotate(${idx === 0 ? -45 : 45}deg) scale(0.94)`, opacity: 0 },
            { transform: "rotate(0deg) scale(1)", opacity: 1 },
          ],
          {
            duration: 920,
            delay: 60 + idx * 80,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            fill: "both",
          }
        );
      });

      words.forEach((word, wIdx) => {
        const letters = Array.from(
          word.querySelectorAll<HTMLElement>(".hero-letter")
        );
        const dir = wIdx === 0 ? 1 : -1;
        const total = letters.length;
        letters.forEach((el, i) => {
          const staggerOrder = wIdx === 0 ? i : total - 1 - i;
          el.style.transformOrigin = wIdx === 0 ? "50% 100%" : "50% 0%";
          el.animate(
            [
              {
                transform: `perspective(600px) translateY(${88 * dir}%) rotateX(${-68 * dir}deg) scaleY(0.76)`,
                opacity: 0,
              },
              {
                transform: "perspective(600px) translateY(0%) rotateX(0deg) scaleY(1)",
                opacity: 1,
              },
            ],
            {
              duration: 780,
              delay: wIdx * 100 + staggerOrder * 32,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              fill: "both",
            }
          );
        });
      });
    };

    play();
    const onReplay = () => play();
    window.addEventListener("hero-replay", onReplay);
    return () => window.removeEventListener("hero-replay", onReplay);
  }, []);

  // SINGLE continuous 180-deg 3D scroll-flip portrait (Hero B&W -> Bio Color)
  useEffect(() => {
    const section = sectionRef.current;
    const journey = journeyRef.current;
    const card = cardRef.current;
    const heroAnchor = heroAnchorRef.current;
    const bioAnchor = bioAnchorRef.current;
    if (!section || !journey || !card || !heroAnchor || !bioAnchor) return;

    const stage = journey.querySelector<HTMLElement>(".portrait-sticky-stage");
    if (!stage) return;

    const mqMotion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const mqCoarse = window.matchMedia("(max-width: 700px) and (pointer: coarse)");

    let rafId = 0;
    let current = 0;
    let target = 0;
    let startY = 0;
    let travel = 1;
    let scaleX = 0.65;
    let scaleY = 0.65;
    let dx = 0;
    let dy = 0;
    let rStart = 9;
    let rEnd = 16;
    let lastTs = 0;
    let disposed = false;

    const applyTransform = () => {
      const sx = scaleX + (1 - scaleX) * current;
      const sy = scaleY + (1 - scaleY) * current;
      const ease = current * current * (3 - 2 * current); // smoothstep
      card.style.transform = `perspective(1200px) translate(${dx * (1 - current)}px, ${dy * (1 - current)}px) scale(${sx}, ${sy}) rotateY(${180 * ease}deg)`;
      card.style.borderRadius = `${rStart + (rEnd - rStart) * current}px`;
      card.style.willChange = current > 0 && current < 1 ? "transform" : "auto";
      section.classList.toggle("portrait-motion-active", target > 0 || current > 0);
    };

    const tick = (ts: number) => {
      const dt = lastTs ? Math.min(ts - lastTs, 64) : 16.67;
      lastTs = ts;
      current += (target - current) * (1 - Math.exp(-dt / (mqCoarse.matches ? 100 : 65)));
      const done = Math.abs(target - current) < 0.0001;
      if (done) current = target;
      applyTransform();
      if (done) {
        rafId = 0;
        lastTs = 0;
      } else {
        rafId = requestAnimationFrame(tick);
      }
    };

    const onScroll = () => {
      if (!mqMotion.matches) return;
      target = Math.max(0, Math.min(1, (window.scrollY - startY) / travel));
      section.classList.toggle("portrait-motion-active", target > 0 || current > 0);
      if (!rafId && target !== current) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const measure = () => {
      if (disposed) return;
      cancelAnimationFrame(rafId);
      rafId = 0;
      lastTs = 0;

      if (!mqMotion.matches) {
        section.classList.remove("portrait-motion-ready", "portrait-motion-active");
        return;
      }

      section.classList.add("portrait-motion-ready");

      const secRect = section.getBoundingClientRect();
      const hRect = heroAnchor.getBoundingClientRect();
      const bRect = bioAnchor.getBoundingClientRect();
      const vh = mqCoarse.matches
        ? stage.getBoundingClientRect().height
        : document.documentElement.clientHeight;

      const stickyTop = Math.max(92, vh - 24 - bRect.height);
      startY = secRect.top + window.scrollY;
      travel = bRect.top + window.scrollY - startY - stickyTop;

      if (travel <= 20 || bRect.width < 10) {
        section.classList.remove("portrait-motion-ready", "portrait-motion-active");
        return;
      }

      scaleX = hRect.width / bRect.width;
      scaleY = hRect.height / bRect.height;
      dx = hRect.left + hRect.width / 2 - (bRect.left + bRect.width / 2);
      dy = hRect.top + window.scrollY - startY - stickyTop - (bRect.height - hRect.height) / 2;
      rStart = parseFloat(getComputedStyle(heroAnchor).borderTopLeftRadius) / Math.min(scaleX, scaleY);
      rEnd = parseFloat(getComputedStyle(bioAnchor).borderTopLeftRadius);

      journey.style.height = `${travel + vh}px`;
      card.style.width = `${bRect.width}px`;
      card.style.height = `${bRect.height}px`;
      card.style.left = `${bRect.left - secRect.left}px`;
      card.style.top = `${stickyTop}px`;

      current = target = Math.max(0, Math.min(1, (window.scrollY - startY) / travel));
      section.classList.toggle("portrait-motion-active", target > 0);
      applyTransform();
    };

    const ro = new ResizeObserver(measure);
    ro.observe(heroAnchor);
    ro.observe(bioAnchor);

    let lastW = window.innerWidth;
    const onResize = () => {
      if (mqCoarse.matches && window.innerWidth === lastW) return;
      lastW = window.innerWidth;
      measure();
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pageshow", measure);
    mqMotion.addEventListener("change", measure);

    measure();
    document.fonts.ready.then(measure);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pageshow", measure);
      mqMotion.removeEventListener("change", measure);
      section.classList.remove("portrait-motion-ready", "portrait-motion-active");
    };
  }, []);

  const line1Chars = Array.from(PROFILE.roleLine1);
  const line2Chars = Array.from(PROFILE.roleLine2);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="about-section relative w-full overflow-x-clip"
    >
      {/* Interactive WebGL subtle code backdrop spanning the Hero */}
      <HeroCodeBackdrop />

      {/* Single Continuous 3D Scroll-Flipping Portrait Card */}
      <div ref={journeyRef} className="portrait-journey" aria-hidden="true">
        <div className="portrait-sticky-stage">
          <div ref={cardRef} className="portrait-card">
            <div className="portrait-face portrait-face-front">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={PROFILE.portrait}
                alt=""
                width={720}
                height={720}
                decoding="async"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="portrait-face portrait-face-back">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={PROFILE.portrait}
                alt=""
                width={720}
                height={720}
                decoding="async"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ACT 1: Hero */}
      <div id="top" className="hero editorial-wrap">
        <div className="hero-heading-composition">
          <h1
            ref={titleRef}
            className="hero-title"
            aria-label={`${PROFILE.roleLine1} ${PROFILE.roleLine2}`}
          >
            <span className="hero-line-mask block overflow-y-clip py-[0.04em]">
              <span className="hero-word inline-flex items-center justify-center whitespace-nowrap">
                <BracketMark side="open" />
                {line1Chars.map((ch, i) => (
                  <span key={i} className="hero-letter inline-block">
                    {ch === " " ? "\u00A0" : ch}
                  </span>
                ))}
              </span>
            </span>
            <span className="hero-line-mask block overflow-y-clip py-[0.04em]">
              <span className="hero-word inline-flex items-center justify-center whitespace-nowrap">
                {line2Chars.map((ch, i) => (
                  <span key={i} className="hero-letter inline-block">
                    {ch === " " ? "\u00A0" : ch}
                  </span>
                ))}
                <BracketMark side="close" />
              </span>
            </span>
          </h1>
        </div>

        {/* Hero Anchor (source position for the single flipping card) */}
        <div ref={heroAnchorRef} className="hero-portrait-link">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={PROFILE.portrait}
            alt="Portrait of Gurarpit Singh wearing a maroon Sikh turban"
            width={720}
            height={720}
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover object-top"
          />
        </div>

        {/* Hero Footer Metadata Row */}
        <div className="hero-footer editorial-wrap">
          <p className="hero-year">©2026</p>
          <p className="hero-focus">
            <span>{"{{ /"}</span>
            <span>{displayed}</span>
            <span className="typing-cursor inline-block w-[1.5px] h-[14px] bg-ink align-middle mx-[1px]" />
            <span>{" }}"}</span>
          </p>
        </div>
      </div>

      {/* ACT 2: Asymmetric Editorial Bio Split */}
      <div className="relative z-10 editorial-wrap py-20 sm:py-32 lg:py-36">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* Left Greeting */}
          <div className="lg:col-span-4 space-y-5">
            <h2 className="text-[clamp(44px,5.6vw,78px)] font-semibold tracking-[-0.05em] leading-[0.94] text-ink">
              Hi, I&apos;m <br />
              {PROFILE.firstName}.
            </h2>
            <p className="text-[18px] sm:text-[22px] font-medium tracking-[-0.025em] text-ink leading-snug max-w-[16ch]">
              Applied AI &amp; ML Systems Researcher.
            </p>
            <p className="text-[14px] text-ink-soft font-medium">
              {PROFILE.location}
            </p>
          </div>

          {/* Center Bio Anchor (destination for the single flipped color portrait; FIRST on mobile) */}
          <div className="order-first lg:order-none lg:col-span-4 flex justify-center">
            <div ref={bioAnchorRef} className="bio-portrait w-full max-w-[300px] sm:max-w-[340px] mx-auto">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={PROFILE.portrait}
                alt="Gurarpit Singh — Applied AI Engineer"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          {/* Right Editorial Bio */}
          <div className="lg:col-span-4 space-y-6">
            <p className="text-[clamp(18px,1.6vw,22px)] leading-[1.48] text-ink-soft">
              I build{" "}
              <strong className="text-ink font-semibold">
                calibrated AI verifiers
              </strong>
              ,{" "}
              <strong className="text-ink font-semibold">
                compressed LLMs
              </strong>
              , and{" "}
              <strong className="text-ink font-semibold">
                formally verified research
              </strong>{" "}
              in Python, PyTorch, JAX, and Lean 4.
            </p>
            <p className="text-[15px] leading-[1.6] text-ink-soft">
              Currently a Research &amp; Data Science Associate at{" "}
              <strong className="text-ink font-semibold">ICMR</strong> and an{" "}
              <strong className="text-ink font-semibold">
                Adobe Student Insider
              </strong>{" "}
              (1 of 4 Ignite Talk speakers from 19,000+ applicants). Co-inventor
              on Indian patent app. 202611147658, 2× national hackathon winner,
              and IEEE Access peer reviewer.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#projects"
                className="wave-target inline-flex items-center gap-1.5 px-5 py-3 rounded-[8px] bg-ink text-canvas text-[13px] font-semibold hover:opacity-90 transition-opacity"
              >
                <span className="wave-window">
                  <span className="wave-glyph" data-char="Explore projects">
                    Explore projects
                  </span>
                </span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="wave-target inline-flex items-center gap-1.5 px-5 py-3 rounded-[8px] border border-line bg-surface/60 text-ink text-[13px] font-medium hover:border-ink transition-colors"
              >
                <span className="wave-window">
                  <span className="wave-glyph" data-char="Resume PDF">
                    Resume PDF
                  </span>
                </span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
