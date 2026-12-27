"use client";

import React, { useEffect, useState } from "react";

type Phase = "monogram" | "expand" | "exit" | "done";

// Play once per full page load; never re-trigger during client-side route transitions
let preloaderPlayed = false;

export default function Preloader() {
  const [phase, setPhase] = useState<Phase>("monogram");

  useEffect(() => {
    if (preloaderPlayed) {
      setPhase("done");
      return;
    }

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      preloaderPlayed = true;
      setPhase("done");
      return;
    }

    preloaderPlayed = true;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const tExpand = window.setTimeout(() => setPhase("expand"), 420);
    const tExit = window.setTimeout(() => {
      setPhase("exit");
      document.body.style.overflow = prevOverflow;
      window.dispatchEvent(new Event("hero-replay"));
    }, 1360);
    const tDone = window.setTimeout(() => setPhase("done"), 1900);

    const dismiss = () => {
      window.clearTimeout(tExpand);
      window.clearTimeout(tExit);
      window.clearTimeout(tDone);
      document.body.style.overflow = prevOverflow;
      setPhase("exit");
      window.dispatchEvent(new Event("hero-replay"));
      window.setTimeout(() => setPhase("done"), 480);
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.clearTimeout(tExpand);
      window.clearTimeout(tExit);
      window.clearTimeout(tDone);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  if (phase === "done") return null;

  const isExpanded = phase === "expand" || phase === "exit";
  const isExiting = phase === "exit";

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading Gurarpit Singh portfolio"
      onClick={() => {
        if (phase === "monogram" || phase === "expand") {
          setPhase("exit");
          document.body.style.overflow = "";
          window.dispatchEvent(new Event("hero-replay"));
          window.setTimeout(() => setPhase("done"), 480);
        }
      }}
      className={`preloader-curtain ${isExiting ? "is-exiting" : ""}`}
    >
      <div className="preloader-lockup">
        <div
          className={`preloader-word ${isExpanded ? "is-expanded" : ""}`}
          aria-hidden="true"
        >
          <span className="preloader-initial">G</span>
          <span className="preloader-tail preloader-tail-first">urarpit</span>
          <span className="preloader-gap" />
          <span className="preloader-initial">S</span>
          <span className="preloader-tail preloader-tail-last">ingh</span>
          <span className="preloader-dot">.</span>
        </div>

        <div className={`preloader-rule ${isExpanded ? "is-expanded" : ""}`} />
      </div>
    </div>
  );
}
