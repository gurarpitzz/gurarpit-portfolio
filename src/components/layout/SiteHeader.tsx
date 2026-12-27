"use client";

import React, { useEffect, useRef, useState } from "react";
import { Ellipsis, FileText, GraduationCap, Github, Linkedin, Moon, Sun, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const PRIMARY_LINKS = [
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "about", label: "About", href: "#about" },
  { id: "contact", label: "Contact", href: "#contact" },
];

const SECONDARY_LINKS = [
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "research", label: "Research", href: "#research" },
  { id: "moments", label: "In the Field", href: "#moments" },
  { id: "experience", label: "Experience", href: "#experience" },
];

function MenuPieceText({ text }: { text: string }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {Array.from(text).map((ch, idx) => (
          <span key={idx} className="nav-menu-piece">
            {ch === " " ? "\u00A0" : ch}
          </span>
        ))}
      </span>
    </>
  );
}

function WavePieceText({ text }: { text: string }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline-flex items-baseline">
        {text.split(/(\s+)/).map((part, wi) =>
          part.trim() ? (
            <span key={wi} className="wave-window align-baseline">
              <span className="wave-glyph" data-char={part}>
                {Array.from(part).map((ch, ci) => (
                  <span key={ci} className="nav-menu-piece">
                    {ch}
                  </span>
                ))}
              </span>
            </span>
          ) : (
            <span key={wi} className="whitespace-pre">
              {part}
            </span>
          )
        )}
      </span>
    </>
  );
}

function WaveIcon({
  children,
  size = 20,
}: {
  children: React.ReactNode;
  size?: number;
}) {
  return (
    <span
      className="wave-icon"
      aria-hidden="true"
      style={{ ["--wave-icon-size" as string]: `${size}px` }}
    >
      <span className="wave-icon-track">
        <span>{children}</span>
        <span>{children}</span>
      </span>
    </span>
  );
}

export default function SiteHeader() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [open, setOpen] = useState(false);

  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const wordmarkRef = useRef<HTMLSpanElement | null>(null);
  const motionStateRef = useRef<"closed" | "open" | "closing">("closed");
  const activeAnimsRef = useRef<Animation[]>([]);

  useEffect(() => {
    const current =
      document.documentElement.getAttribute("data-theme") === "dark"
        ? "dark"
        : "light";
    setTheme(current);
  }, []);

  // Playful inertial 360-deg wordmark spin (matches Aswin's exact timing)
  useEffect(() => {
    const el = wordmarkRef.current;
    const link = el?.closest("a");
    if (!el || !link) return;

    const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;
    let timerId = 0;
    let hovered = false;
    let spin: {
      from: number;
      target: number;
      started: number;
      speed: number;
      fastFor: number;
      coastFor: number;
    } | null = null;

    const sample = (now: number) => {
      if (!spin) return { angle: 0, speed: 0, finished: true };
      const t = Math.max(0, now - spin.started);
      if (t < spin.fastFor) {
        return {
          angle: spin.from + spin.speed * t,
          speed: spin.speed,
          finished: false,
        };
      }
      const p = Math.min(1, (t - spin.fastFor) / Math.max(1, spin.coastFor));
      const coastDist = (spin.speed * spin.coastFor) / 2;
      return {
        angle: spin.from + spin.speed * spin.fastFor + coastDist * (2 * p - p * p),
        speed: spin.speed * (1 - p),
        finished: p === 1,
      };
    };

    const stop = () => {
      cancelAnimationFrame(rafId);
      rafId = 0;
      spin = null;
      el.style.removeProperty("rotate");
    };

    const frame = (now: number) => {
      const s = sample(now);
      if (s.finished) {
        stop();
      } else {
        el.style.rotate = `${s.angle}deg`;
        rafId = requestAnimationFrame(frame);
      }
    };

    const launch = (next: NonNullable<typeof spin>) => {
      cancelAnimationFrame(rafId);
      spin = next;
      rafId = requestAnimationFrame(frame);
    };

    const kick = () => {
      if (mqReduce.matches || document.hidden) return;
      const now = performance.now();
      const { angle } = sample(now);
      let delta = 360 - (((angle % 360) + 360) % 360);
      if (delta < 180) delta += 360;
      const speed = 1.05;
      const fastFor = 120;
      launch({
        from: angle,
        target: angle + delta,
        started: now,
        speed,
        fastFor,
        coastFor: (2 * (delta - speed * fastFor)) / speed,
      });
    };

    const schedule = () => {
      window.clearInterval(timerId);
      if (mqReduce.matches || document.hidden) {
        hovered = false;
        stop();
        return;
      }
      if (!hovered && document.activeElement !== link) {
        timerId = window.setInterval(() => {
          if (!spin && !hovered) kick();
        }, 3200);
      }
    };

    const onEnter = (e: PointerEvent) => {
      if (e.pointerType === "touch" || hovered) return;
      hovered = true;
      window.clearInterval(timerId);
      kick();
    };
    const onLeave = () => {
      hovered = false;
      schedule();
    };
    const onFocus = () => {
      window.clearInterval(timerId);
      if (!hovered) kick();
    };
    const onBlur = () => schedule();

    link.addEventListener("pointerenter", onEnter);
    link.addEventListener("pointerleave", onLeave);
    link.addEventListener("focus", onFocus);
    link.addEventListener("blur", onBlur);
    mqReduce.addEventListener("change", schedule);
    document.addEventListener("visibilitychange", schedule);
    schedule();

    return () => {
      window.clearInterval(timerId);
      stop();
      link.removeEventListener("pointerenter", onEnter);
      link.removeEventListener("pointerleave", onLeave);
      link.removeEventListener("focus", onFocus);
      link.removeEventListener("blur", onBlur);
      mqReduce.removeEventListener("change", schedule);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // ignore storage errors
    }
  };

  const cleanupAnims = () => {
    activeAnimsRef.current.forEach((a) => {
      try {
        a.cancel();
      } catch {
        // ignore
      }
    });
    activeAnimsRef.current = [];
  };

  const openMenu = () => {
    const dlg = dialogRef.current;
    if (!dlg || motionStateRef.current !== "closed") return;
    cleanupAnims();
    motionStateRef.current = "open";
    dlg.dataset.motion = "open";
    dlg.style.removeProperty("transform");
    dlg.style.removeProperty("opacity");
    dlg.style.removeProperty("transform-origin");
    dlg.showModal();
    setOpen(true);
    dlg.querySelector(".nav-panel")?.scrollTo(0, 0);
  };

  const closeMenu = (afterClose?: () => void) => {
    const dlg = dialogRef.current;
    if (!dlg || !dlg.open || motionStateRef.current === "closing") return;

    cleanupAnims();
    motionStateRef.current = "closing";
    dlg.dataset.motion = "closing";

    const finish = () => {
      cleanupAnims();
      dlg.style.removeProperty("transform");
      dlg.style.removeProperty("opacity");
      dlg.style.removeProperty("transform-origin");
      dlg.querySelectorAll<HTMLElement>(".nav-menu-piece").forEach((el) => {
        el.style.removeProperty("transform");
        el.style.removeProperty("opacity");
        el.style.removeProperty("will-change");
      });
      if (dlg.open) dlg.close();
      afterClose?.();
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }

    const dlgRect = dlg.getBoundingClientRect();
    const triggerRect = triggerRef.current?.getBoundingClientRect();
    const pieces = Array.from(dlg.querySelectorAll<HTMLElement>(".nav-menu-piece"));

    const isCoarse = window.matchMedia("(hover: none) and (pointer: coarse)").matches;

    if (isCoarse) {
      pieces.forEach((el, i) => {
        const a = el.animate(
          [
            { transform: "translate(0px, 0px)", opacity: 1 },
            { transform: "translate(0px, 48px)", opacity: 0 },
          ],
          {
            duration: 240,
            delay: (i / Math.max(1, pieces.length)) * 60,
            easing: "cubic-bezier(0.55, 0.055, 0.675, 0.19)",
            fill: "forwards",
          }
        );
        activeAnimsRef.current.push(a);
      });
    } else {
      // Exact gravity-drop scatter falling off the bottom of the white card
      pieces.forEach((el, i) => {
        const rect = el.getBoundingClientRect();
        const dropY = dlgRect.bottom - rect.top + 80;
        const driftX = ((29 * i) % 83) - 41;
        const rot = ((37 * i) % 97) - 48;
        const delay = 140 + Math.random() * 190;
        el.style.willChange = "transform, opacity";

        const fall = el.animate(
          [
            { transform: "translate(0px, 0px) rotate(0deg)", opacity: 1 },
            {
              transform: `translate(${driftX * 0.72}px, ${dropY * 0.72}px) rotate(${rot * 0.72}deg)`,
              opacity: 1,
              offset: 0.74,
            },
            {
              transform: `translate(${driftX}px, ${dropY}px) rotate(${rot}deg)`,
              opacity: 0,
            },
          ],
          {
            duration: 680,
            delay,
            easing: "cubic-bezier(0.55, 0.055, 0.675, 0.19)",
            fill: "forwards",
          }
        );
        activeAnimsRef.current.push(fall);
      });
    }

    // Shrink the white dialog card back toward the top-right trigger button
    const scaleX = triggerRect ? triggerRect.width / Math.max(1, dlgRect.width) : 0.06;
    const scaleY = triggerRect ? triggerRect.height / Math.max(1, dlgRect.height) : 0.04;
    const tx = triggerRect ? triggerRect.right - dlgRect.right : 0;
    const ty = triggerRect ? triggerRect.top - dlgRect.top : -16;

    dlg.style.transformOrigin = "top right";
    const shrink = dlg.animate(
      [
        { transform: "translate(0px, 0px) scale(1, 1)", opacity: 1 },
        {
          transform: `translate(${tx}px, ${ty}px) scale(${scaleX}, ${scaleY})`,
          opacity: 0,
        },
      ],
      {
        duration: isCoarse ? 220 : 420,
        delay: isCoarse ? 240 : 620,
        easing: "cubic-bezier(0.645, 0.045, 0.355, 1)",
        fill: "forwards",
      }
    );
    activeAnimsRef.current.push(shrink);
    shrink.onfinish = finish;
  };

  return (
    <>
      <header className="site-header">
        <div className="flex items-center justify-between h-[60px] px-4 rounded-full bg-[#141414] text-[#f8f7f4] shadow-[0_14px_40px_rgba(0,0,0,0.22)] border border-white/10 overflow-hidden">
          <a
            href="#top"
            onClick={() => window.dispatchEvent(new Event("hero-replay"))}
            aria-label={`${PROFILE.fullName}, home`}
            className="text-[18px] sm:text-[20px] font-semibold tracking-[-0.04em] pl-1 hover:opacity-85 transition-opacity"
          >
            <span ref={wordmarkRef} className="wordmark-text">
              {PROFILE.firstName}
            </span>
          </a>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
              aria-pressed={theme === "dark"}
              className="wave-target w-9 h-9 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              <WaveIcon size={18}>
                {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
              </WaveIcon>
            </button>

            <button
              ref={triggerRef}
              type="button"
              onClick={openMenu}
              aria-label="Navigation menu"
              aria-expanded={open}
              aria-controls="navigation-panel"
              aria-haspopup="dialog"
              className="wave-target h-9 px-3 rounded-[10px] bg-[#f8f7f4] text-[#141414] flex items-center justify-center hover:opacity-90 transition-opacity"
            >
              <WaveIcon size={22}>
                <Ellipsis size={22} />
              </WaveIcon>
            </button>
          </div>
        </div>
      </header>

      {/* Right-side White Box Native Dialog with Gravity-Drop Close */}
      <dialog
        ref={dialogRef}
        id="navigation-panel"
        className="nav-dialog"
        aria-label="Navigation menu"
        onCancel={(e) => {
          e.preventDefault();
          closeMenu();
        }}
        onClose={() => {
          cleanupAnims();
          motionStateRef.current = "closed";
          delete dialogRef.current?.dataset.motion;
          setOpen(false);
          triggerRef.current?.focus({ preventScroll: true });
        }}
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          if (
            e.target === e.currentTarget &&
            (e.clientX < rect.left ||
              e.clientX > rect.right ||
              e.clientY < rect.top ||
              e.clientY > rect.bottom)
          ) {
            closeMenu();
            return;
          }
          const anchor = (e.target as HTMLElement).closest("a[href]") as HTMLAnchorElement | null;
          if (
            anchor &&
            anchor.target !== "_blank" &&
            anchor.getAttribute("href")?.startsWith("#")
          ) {
            e.preventDefault();
            const href = anchor.getAttribute("href")!;
            closeMenu(() => {
              const dest = document.querySelector(href);
              if (dest) {
                dest.scrollIntoView({ behavior: "smooth" });
              } else {
                window.location.hash = href;
              }
            });
          }
        }}
      >
        <div className="nav-panel">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => closeMenu()}
              aria-label="Close navigation menu"
              className="nav-panel-close"
            >
              <MenuPieceText text="close" />
              <span className="nav-close-circle nav-menu-piece">
                <X size={23} aria-hidden="true" />
              </span>
            </button>
          </div>

          <nav
            aria-label="Site navigation"
            className="flex-1 flex flex-col justify-center gap-8 py-10"
          >
            <div className="nav-menu-primary">
              {PRIMARY_LINKS.map((item) => (
                <a key={item.id} href={item.href}>
                  <MenuPieceText text={item.label} />
                </a>
              ))}
            </div>

            <div className="nav-menu-secondary">
              {SECONDARY_LINKS.map((item) => (
                <a key={item.id} href={item.href} className="wave-target">
                  <WavePieceText text={item.label} />
                </a>
              ))}
            </div>
          </nav>

          <div className="flex flex-wrap items-center justify-between gap-5 pt-4">
            <a
              href={`mailto:${PROFILE.email}`}
              className="wave-target text-[16px] tracking-[-0.025em] min-h-[44px] inline-flex items-center hover:underline underline-offset-4"
            >
              <WavePieceText text={PROFILE.email} />
            </a>

            <div className="nav-panel-socials flex items-center gap-2">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="nav-menu-piece wave-target"
              >
                <WaveIcon size={18}>
                  <Linkedin size={18} />
                </WaveIcon>
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="nav-menu-piece wave-target"
              >
                <WaveIcon size={18}>
                  <Github size={18} />
                </WaveIcon>
              </a>
              <a
                href={PROFILE.scholarUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Google Scholar"
                className="nav-menu-piece wave-target"
              >
                <WaveIcon size={18}>
                  <GraduationCap size={18} />
                </WaveIcon>
              </a>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Resume PDF"
                className="nav-menu-piece wave-target"
              >
                <WaveIcon size={18}>
                  <FileText size={18} />
                </WaveIcon>
              </a>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
