import React from "react";
import { SKILL_GROUPS } from "@/data/portfolio";

export default function TechStack() {
  return (
    <section id="skills" className="border-t border-ink py-24 sm:py-32">
      <div className="editorial-wrap space-y-16 sm:space-y-20">
        {/* Split Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <h2 className="text-[clamp(42px,5.5vw,68px)] font-semibold tracking-[-0.045em] leading-[0.98] text-ink">
            Tech Stack
          </h2>
          <p className="text-[15px] text-ink-soft max-w-[24ch] leading-relaxed">
            The tools behind my research and production builds.
          </p>
        </div>

        {/* Staggered 3-Column Staircase */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12 items-start">
          {SKILL_GROUPS.map((group, idx) => (
            <article
              key={group.title}
              className={`border-t-2 border-ink pt-7 min-w-0 ${
                idx === 1 ? "lg:mt-16" : idx === 2 ? "lg:mt-32" : ""
              }`}
            >
              <h3 className="text-[clamp(26px,2.4vw,36px)] font-semibold tracking-[-0.035em] leading-[1.12] text-ink max-w-[14ch]">
                {group.title}
              </h3>

              <p className="text-[14px] text-ink-soft leading-[1.6] mt-5 mb-7 max-w-[34ch]">
                {group.note}
              </p>

              <ul className="skills-type-mosaic flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item.label}>{item.label}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
