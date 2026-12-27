"use client";

import React, { useEffect, useRef, useState } from "react";

const SKETCH_META: Record<string, { fig: string; caption: string }> = {
  patent: {
    fig: "FIG. 01",
    caption: "AUTONOMOUS DISCOVERY LOOP",
  },
  "protein-dynamics": {
    fig: "FIG. 02",
    caption: "SPARSE CONTACT GRAPH · 53.8×",
  },
  qec: {
    fig: "FIG. 03",
    caption: "STABILIZER LATTICE · LEAN 4",
  },
  ame: {
    fig: "FIG. 04",
    caption: "AME(15,8) ENTANGLEMENT RING",
  },
  dgeneric: {
    fig: "FIG. 05",
    caption: "CONSERVED ORBIT · ΔE < 10⁻¹³",
  },
};

function PatentSketch() {
  return (
    <svg
      viewBox="0 0 260 150"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="w-full h-auto overflow-visible"
    >
      {/* Subtle blueprint calibration crosshairs */}
      <line
        x1="130"
        y1="8"
        x2="130"
        y2="142"
        stroke="var(--ink)"
        strokeOpacity="0.1"
        strokeDasharray="2 5"
      />
      <line
        x1="34"
        y1="75"
        x2="226"
        y2="75"
        stroke="var(--ink)"
        strokeOpacity="0.1"
        strokeDasharray="2 5"
      />

      {/* Slowly rotating outer compass tick ring */}
      <g className="sketch-spin-slow" style={{ transformOrigin: "130px 75px" }}>
        <circle
          cx="130"
          cy="75"
          r="58"
          stroke="var(--ink)"
          strokeOpacity="0.18"
          strokeWidth="1"
          strokeDasharray="3 8"
        />
        <line x1="130" y1="12" x2="130" y2="19" stroke="var(--ink)" strokeOpacity="0.45" strokeWidth="1.2" />
        <line x1="130" y1="131" x2="130" y2="138" stroke="var(--ink)" strokeOpacity="0.45" strokeWidth="1.2" />
        <line x1="67" y1="75" x2="74" y2="75" stroke="var(--ink)" strokeOpacity="0.45" strokeWidth="1.2" />
        <line x1="186" y1="75" x2="193" y2="75" stroke="var(--ink)" strokeOpacity="0.45" strokeWidth="1.2" />
      </g>

      {/* Flowing autonomous discovery cycle */}
      <path
        d="M 130 31 C 160 31, 179 62, 169 96 C 160 120, 100 120, 91 96 C 81 62, 100 31, 130 31 Z"
        stroke="var(--ink)"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeDasharray="10 6"
        className="sketch-flow"
      />

      {/* Radiating search rays from central verifier */}
      <g stroke="var(--maroon)" strokeOpacity="0.28" strokeWidth="1" strokeDasharray="3 4">
        <line x1="130" y1="62" x2="130" y2="39" />
        <line x1="120" y1="81" x2="99" y2="95" />
        <line x1="140" y1="81" x2="161" y2="95" />
      </g>

      {/* Central maroon verifier diamond */}
      <g className="sketch-pulse" style={{ transformOrigin: "130px 75px" }}>
        <polygon
          points="130,61 144,75 130,89 116,75"
          fill="var(--maroon-soft)"
          stroke="var(--maroon)"
          strokeWidth="1.5"
        />
        <circle cx="130" cy="75" r="2.6" fill="var(--maroon)" />
      </g>

      {/* 3 stage nodes: HYP -> SRC -> VRF */}
      <g>
        <rect x="110" y="16" width="40" height="20" rx="5" fill="var(--canvas)" stroke="var(--ink)" strokeWidth="1.3" />
        <text x="130" y="29.5" textAnchor="middle" fill="var(--ink)" fontSize="8.5" fontFamily="var(--font-jetbrains-mono), monospace" fontWeight="600">
          HYP
        </text>
      </g>
      <g>
        <rect x="159" y="88" width="40" height="20" rx="5" fill="var(--canvas)" stroke="var(--ink)" strokeWidth="1.3" />
        <text x="179" y="101.5" textAnchor="middle" fill="var(--ink)" fontSize="8.5" fontFamily="var(--font-jetbrains-mono), monospace" fontWeight="600">
          SRC
        </text>
      </g>
      <g>
        <rect x="61" y="88" width="40" height="20" rx="5" fill="var(--canvas)" stroke="var(--maroon)" strokeWidth="1.3" />
        <text x="81" y="101.5" textAnchor="middle" fill="var(--maroon)" fontSize="8.5" fontFamily="var(--font-jetbrains-mono), monospace" fontWeight="600">
          VRF
        </text>
      </g>

      {/* Subtle directional arrowheads */}
      <path d="M 164 46 L 171 52 L 163 54" stroke="var(--ink)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 134 119 L 126 115 L 134 111" stroke="var(--ink)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 92 49 L 96 42 L 101 48" stroke="var(--ink)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ProteinSketch() {
  const nodes = [
    [34, 96],
    [60, 50],
    [88, 102],
    [118, 42],
    [146, 104],
    [176, 46],
    [206, 98],
    [228, 62],
  ];

  return (
    <svg
      viewBox="0 0 260 150"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="w-full h-auto overflow-visible"
    >
      {/* Subtle coordinate baseline */}
      <line x1="20" y1="126" x2="240" y2="126" stroke="var(--ink)" strokeOpacity="0.12" strokeDasharray="2 5" />

      <g className="sketch-breathe">
        {/* Hand-drawn macromolecular backbone curve */}
        <path
          d="M 34 96 C 42 52, 52 38, 60 50 C 70 64, 76 116, 88 102 C 100 88, 104 28, 118 42 C 132 56, 134 118, 146 104 C 160 88, 162 32, 176 46 C 190 60, 192 112, 206 98 C 216 88, 222 72, 228 62"
          stroke="var(--ink)"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="sketch-draw"
        />

        {/* Subtle ribbon shadow stroke */}
        <path
          d="M 34 100 C 42 56, 52 42, 60 54 C 70 68, 76 120, 88 106 C 100 92, 104 32, 118 46 C 132 60, 134 122, 146 108 C 160 92, 162 36, 176 50 C 190 64, 192 116, 206 102 C 216 92, 222 76, 228 66"
          stroke="var(--ink)"
          strokeOpacity="0.14"
          strokeWidth="1.2"
          strokeLinecap="round"
        />

        {/* Sparse contact-gate dashed chords linking folded domains */}
        <path
          d="M 60 50 Q 89 16 118 42"
          stroke="var(--maroon)"
          strokeWidth="1.35"
          strokeDasharray="4 4"
          className="sketch-flow"
        />
        <path
          d="M 88 102 Q 117 132 146 104"
          stroke="var(--maroon)"
          strokeWidth="1.35"
          strokeDasharray="4 4"
          className="sketch-flow-slow"
        />
        <path
          d="M 118 42 Q 147 14 176 46"
          stroke="var(--maroon)"
          strokeWidth="1.35"
          strokeDasharray="4 4"
          className="sketch-flow"
        />
        <path
          d="M 146 104 Q 176 130 206 98"
          stroke="var(--maroon)"
          strokeWidth="1.25"
          strokeDasharray="4 4"
          strokeOpacity="0.8"
          className="sketch-flow-slow"
        />
        <path
          d="M 60 50 Q 103 78 146 104"
          stroke="var(--ink-soft)"
          strokeOpacity="0.35"
          strokeWidth="1"
          strokeDasharray="3 5"
        />

        {/* Residue nodes along backbone */}
        {nodes.map(([x, y], i) => (
          <g key={i}>
            <circle
              cx={x}
              cy={y}
              r={i === 3 || i === 4 ? "5.2" : "4"}
              fill={i === 3 || i === 4 ? "var(--maroon)" : "var(--canvas)"}
              stroke={i === 3 || i === 4 ? "var(--maroon)" : "var(--ink)"}
              strokeWidth="1.6"
              className={i === 3 || i === 4 ? "sketch-pulse" : undefined}
            />
          </g>
        ))}
      </g>

      {/* Hand-drawn annotation label */}
      <text x="130" y="139" textAnchor="middle" fill="var(--ink-soft)" fontSize="8" fontFamily="var(--font-jetbrains-mono), monospace">
        890K frames · 5.47 vs 60.47 MiB
      </text>
    </svg>
  );
}

function QecSketch() {
  const xs = [68, 120, 172];
  const ys = [36, 76, 116];

  return (
    <svg
      viewBox="0 0 260 150"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="w-full h-auto overflow-visible"
    >
      {/* Lattice guide edges */}
      {ys.map((y) => (
        <line key={`h-${y}`} x1="68" y1={y} x2="172" y2={y} stroke="var(--ink)" strokeOpacity="0.22" strokeWidth="1.2" />
      ))}
      {xs.map((x) => (
        <line key={`v-${x}`} x1={x} y1="36" x2={x} y2="116" stroke="var(--ink)" strokeOpacity="0.22" strokeWidth="1.2" />
      ))}

      {/* Diagonal stabilizer plaquette loop */}
      <path
        d="M 120 36 L 172 76 L 120 116 L 68 76 Z"
        stroke="var(--maroon)"
        strokeWidth="1.4"
        strokeDasharray="6 5"
        fill="var(--maroon-soft)"
        fillOpacity="0.5"
        className="sketch-flow"
      />

      {/* Active syndrome check arcs around center qubit */}
      <circle
        cx="120"
        cy="76"
        r="19"
        stroke="var(--maroon)"
        strokeWidth="1.1"
        strokeDasharray="3 4"
        className="sketch-spin-slow"
        style={{ transformOrigin: "120px 76px" }}
      />

      {/* 3x3 physical qubits */}
      {xs.map((x, xi) =>
        ys.map((y, yi) => {
          const isCenter = xi === 1 && yi === 1;
          const isSyndrome = (xi === 1 && (yi === 0 || yi === 2)) || (yi === 1 && (xi === 0 || xi === 2));
          return (
            <g key={`${xi}-${yi}`}>
              {isCenter && (
                <circle
                  cx={x}
                  cy={y}
                  r="11"
                  fill="var(--maroon-soft)"
                  stroke="var(--maroon)"
                  strokeWidth="1.4"
                  className="sketch-pulse"
                />
              )}
              <circle
                cx={x}
                cy={y}
                r={isCenter ? "6" : "5"}
                fill={isCenter ? "var(--maroon)" : isSyndrome ? "var(--ink)" : "var(--canvas)"}
                stroke={isCenter ? "var(--maroon)" : "var(--ink)"}
                strokeWidth="1.5"
              />
              {isCenter && (
                <text x={x} y={y + 2.8} textAnchor="middle" fill="#ffffff" fontSize="7.5" fontFamily="var(--font-jetbrains-mono), monospace" fontWeight="700">
                  e
                </text>
              )}
            </g>
          );
        })
      )}

      {/* Lean 4 QED verification callout */}
      <g>
        <line x1="184" y1="76" x2="202" y2="76" stroke="var(--ink)" strokeOpacity="0.45" strokeDasharray="3 3" />
        <rect x="202" y="59" width="44" height="34" rx="7" fill="var(--canvas)" stroke="var(--ink)" strokeWidth="1.3" />
        <path
          d="M 215 73 L 220 78 L 232 66"
          stroke="var(--maroon)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="sketch-pulse"
        />
        <text x="224" y="87" textAnchor="middle" fill="var(--ink)" fontSize="7" fontFamily="var(--font-jetbrains-mono), monospace" fontWeight="600">
          QED
        </text>
      </g>
    </svg>
  );
}

function AmeSketch() {
  const cx = 130;
  const cy = 75;
  const r = 46;
  const pts = Array.from({ length: 8 }, (_, i) => {
    const a = (i * Math.PI * 2) / 8 - Math.PI / 2;
    return [cx + Math.cos(a) * r, cy + Math.sin(a) * r] as const;
  });

  // Curved multi-party entanglement chords crossing bipartition
  const chords = [
    [0, 3],
    [0, 5],
    [1, 4],
    [1, 6],
    [2, 5],
    [2, 7],
    [3, 6],
    [4, 7],
  ];

  return (
    <svg
      viewBox="0 0 260 150"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="w-full h-auto overflow-visible"
    >
      {/* Slowly rotating outer calibration ring */}
      <g className="sketch-spin-slow" style={{ transformOrigin: `${cx}px ${cy}px` }}>
        <circle
          cx={cx}
          cy={cy}
          r="59"
          stroke="var(--ink)"
          strokeOpacity="0.16"
          strokeWidth="1"
          strokeDasharray="2 7"
        />
      </g>

      {/* Main circle connecting 8 qudits */}
      <circle cx={cx} cy={cy} r={r} stroke="var(--ink)" strokeOpacity="0.32" strokeWidth="1.2" />

      {/* Bipartition dashed cut line (n = 2q) */}
      <line x1="60" y1={cy} x2="200" y2={cy} stroke="var(--maroon)" strokeOpacity="0.45" strokeWidth="1.1" strokeDasharray="4 4" />
      <text x="206" y={cy + 3} fill="var(--maroon)" fontSize="8" fontFamily="var(--font-jetbrains-mono), monospace" fontWeight="600">
        n=2q
      </text>

      {/* Curved entanglement chords */}
      {chords.map(([a, b], idx) => {
        const [x1, y1] = pts[a];
        const [x2, y2] = pts[b];
        const isAccent = idx % 3 === 0;
        return (
          <path
            key={`${a}-${b}`}
            d={`M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${cx} ${cy} ${x2.toFixed(1)} ${y2.toFixed(1)}`}
            stroke={isAccent ? "var(--maroon)" : "var(--ink)"}
            strokeOpacity={isAccent ? "0.7" : "0.28"}
            strokeWidth={isAccent ? "1.35" : "1"}
            strokeDasharray={isAccent ? "6 4" : "5 6"}
            className={isAccent ? "sketch-flow" : "sketch-flow-slow"}
          />
        );
      })}

      {/* 8 qudit nodes */}
      {pts.map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={i % 2 === 0 ? "4.6" : "3.8"}
          fill={i === 0 || i === 4 ? "var(--maroon)" : "var(--canvas)"}
          stroke={i === 0 || i === 4 ? "var(--maroon)" : "var(--ink)"}
          strokeWidth="1.5"
          className={i === 0 || i === 4 ? "sketch-pulse" : undefined}
        />
      ))}

      <text x="48" y="34" textAnchor="end" fill="var(--ink-soft)" fontSize="7.5" fontFamily="var(--font-jetbrains-mono), monospace">
        2.4M
      </text>
      <text x="48" y="43" textAnchor="end" fill="var(--ink-soft)" fontSize="7" fontFamily="var(--font-jetbrains-mono), monospace">
        states
      </text>
    </svg>
  );
}

function DGenericSketch() {
  return (
    <svg
      viewBox="0 0 260 150"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="w-full h-auto overflow-visible"
    >
      {/* Hand-drawn phase-space axes (q, p) */}
      <line x1="28" y1="76" x2="232" y2="76" stroke="var(--ink)" strokeOpacity="0.28" strokeWidth="1.1" />
      <line x1="130" y1="14" x2="130" y2="138" stroke="var(--ink)" strokeOpacity="0.28" strokeWidth="1.1" />
      <text x="236" y="79" fill="var(--ink-soft)" fontSize="9" fontFamily="var(--font-jetbrains-mono), monospace">
        q
      </text>
      <text x="135" y="18" fill="var(--ink-soft)" fontSize="9" fontFamily="var(--font-jetbrains-mono), monospace">
        p
      </text>

      {/* Faint dotted drifting non-conservative spiral for contrast */}
      <path
        d="M 130 42 C 176 42, 198 58, 198 76 C 198 98, 166 116, 130 116 C 84 116, 54 96, 54 74 C 54 46, 92 26, 136 26 C 182 26, 214 48, 214 78"
        stroke="var(--ink-soft)"
        strokeOpacity="0.32"
        strokeWidth="1.1"
        strokeDasharray="2 5"
      />

      {/* Exact closed symplectic iso-energy orbit */}
      <ellipse
        cx="130"
        cy="76"
        rx="74"
        ry="41"
        stroke="var(--ink)"
        strokeWidth="1.6"
        className="sketch-draw"
      />

      {/* Inner conserved energy contour */}
      <ellipse
        cx="130"
        cy="76"
        rx="48"
        ry="26.5"
        stroke="var(--ink)"
        strokeOpacity="0.2"
        strokeWidth="1"
        strokeDasharray="4 4"
      />

      {/* Orbiting maroon state point using pure SVG nested-g ellipse transform (viewBox-safe) */}
      <g transform="translate(130, 76) scale(1, 0.554)">
        <g className="sketch-orbit-spin">
          <g transform="translate(74, 0)">
            <ellipse cx="0" cy="0" rx="8.5" ry="15.3" fill="var(--maroon-soft)" />
            <ellipse cx="0" cy="0" rx="4.4" ry="7.9" fill="var(--maroon)" />
          </g>
        </g>
      </g>

      {/* Label showing drift vs conservation */}
      <text x="192" y="29" fill="var(--ink-soft)" fontSize="7.5" fontFamily="var(--font-jetbrains-mono), monospace">
        drift
      </text>
      <text x="130" y="139" textAnchor="middle" fill="var(--maroon)" fontSize="7.5" fontFamily="var(--font-jetbrains-mono), monospace" fontWeight="600">
        H(q, p) = const
      </text>
    </svg>
  );
}

export default function ResearchSketch({ id }: { id: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [entered, setEntered] = useState(false);
  const [playing, setPlaying] = useState(false);

  const meta = SKETCH_META[id];

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        const isVisible = entries[0]?.isIntersecting ?? false;
        setPlaying(isVisible);
        if (isVisible) setEntered(true);
      },
      { rootMargin: "60px", threshold: 0.15 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  if (!meta) return null;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-entered={entered ? "true" : "false"}
      data-playing={playing ? "true" : "false"}
      className="research-sketch relative rounded-xl border border-line bg-surface/45 px-4 py-3.5 overflow-hidden max-w-[380px] lg:max-w-none w-full"
    >
      {/* Tiny corner hairline registration ticks */}
      <span className="pointer-events-none absolute top-2 left-2 w-2.5 h-2.5 border-t border-l border-ink/25" />
      <span className="pointer-events-none absolute top-2 right-2 w-2.5 h-2.5 border-t border-r border-ink/25" />
      <span className="pointer-events-none absolute bottom-2 left-2 w-2.5 h-2.5 border-b border-l border-ink/25" />
      <span className="pointer-events-none absolute bottom-2 right-2 w-2.5 h-2.5 border-b border-r border-ink/25" />

      <div className="flex items-center justify-between gap-2 pb-1.5 mb-1 border-b border-line/70 font-mono text-[9.5px] tracking-[0.08em] text-ink-soft">
        <span className="font-semibold text-ink/75">{meta.fig}</span>
        <span className="truncate">{meta.caption}</span>
      </div>

      <div className="pt-1">
        {id === "patent" && <PatentSketch />}
        {id === "protein-dynamics" && <ProteinSketch />}
        {id === "qec" && <QecSketch />}
        {id === "ame" && <AmeSketch />}
        {id === "dgeneric" && <DGenericSketch />}
      </div>
    </div>
  );
}
