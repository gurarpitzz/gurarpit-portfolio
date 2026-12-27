"use client";

import React, { useEffect, useRef } from "react";
import { HERO_CODE_SNIPPET } from "@/data/portfolio";

const VERT_SRC = `
attribute vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const FRAG_SRC = `
precision highp float;
uniform sampler2D atlas;
uniform vec2 size;
uniform vec2 cell;
uniform float dpr;
uniform float time;
uniform float rest;
uniform float haze;
uniform float hoverInk;
uniform vec3 pointer;
uniform float activity;
uniform vec2 drift;
uniform vec3 color;
uniform vec3 accent;
uniform vec4 waves[6];
uniform vec4 trail[8];

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float smoothNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

void main() {
  vec2 pixel = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y);
  vec2 index = floor(pixel / cell);
  vec2 point = (index + 0.5) * cell / dpr;

  float ring = 0.0;
  for (int i = 0; i < 6; i++) {
    vec4 w = waves[i];
    if (w.w <= 0.0) continue;
    float d = length(point - w.xy) - w.z;
    float k = d > 0.0 ? d / 16.0 : d / 44.0;
    ring = max(ring, exp(-k * k) * w.w);
  }

  float focus = length((point - pointer.xy) / vec2(96.0, 56.0));
  float hover = pointer.z * (1.0 - smoothstep(0.10, 1.0, focus));
  for (int i = 0; i < 8; i++) {
    vec4 t = trail[i];
    if (t.w <= 0.0) continue;
    vec2 v = point - t.xy;
    hover += t.w * exp(-dot(v, v) / (2.0 * t.z * t.z));
  }
  hover = min(hover, 1.0);

  mat2 turn = mat2(0.82, 0.57, -0.57, 0.82);
  vec2 q = turn * (point - drift);
  float blob = smoothNoise(vec2(q.x / 140.0, q.y / 80.0) + vec2(time * 0.04, 0.0)) * 0.62
    + smoothNoise(vec2(q.x / 62.0, q.y / 36.0) + vec2(3.7, time * 0.06)) * 0.38;
  float grain = smoothNoise(vec2(q.x / 30.0, q.y / 14.0) + vec2(time * 0.2, 7.3));
  float cloud = blob * (0.82 + 0.24 * grain);
  float mask = pow(smoothstep(0.45 - 0.18 * activity, 0.82, cloud), 2.3);

  float ink = texture2D(atlas, pixel / size).a;

  // Quiet breathing islands of code visible even without pointer interaction
  vec2 viewport = size / dpr;
  vec2 patchSize = vec2(min(130.0, viewport.x * 0.22), 48.0);
  vec2 a = (point - viewport * vec2(0.16, 0.22)) / patchSize;
  vec2 b = (point - viewport * vec2(0.83, 0.36)) / patchSize;
  vec2 c = (point - viewport * vec2(0.22, 0.77)) / patchSize;
  vec2 d = (point - viewport * vec2(0.84, 0.82)) / patchSize;
  float idle = max(
    max(exp(-dot(a, a)) * (0.85 + 0.15 * sin(time * 0.24)),
        exp(-dot(b, b)) * (0.85 + 0.15 * sin(time * 0.24 + 1.6))),
    max(exp(-dot(c, c)) * (0.85 + 0.15 * sin(time * 0.24 + 3.2)),
        exp(-dot(d, d)) * (0.85 + 0.15 * sin(time * 0.24 + 4.8)))
  );

  float grey = ink * clamp(rest + 0.095 * idle + haze * mask * (1.0 + 0.3 * activity) + hoverInk * hover, 0.0, 1.0);
  float acc = ink * ring * 0.18;
  float alpha = grey + acc - grey * acc;
  vec3 tint = color * grey * (1.0 - acc) + accent * acc;
  gl_FragColor = vec4(tint, alpha);
}
`;

function drawCodeColumns(
  canvas: HTMLCanvasElement,
  width: number,
  height: number,
  dpr: number,
  color: string,
  alpha: number
) {
  canvas.width = Math.max(1, Math.round(width * dpr));
  canvas.height = Math.max(1, Math.round(height * dpr));
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);

  const cols = width >= 1100 ? 4 : width >= 720 ? 3 : 2;
  const padX = Math.max(20, width * 0.025);
  const gap = 28;
  const colW = (width - padX * 2 - gap * (cols - 1)) / cols;
  const fontSize = width >= 900 ? 12.2 : 10.5;
  const lineH = Math.round(fontSize * 1.56);

  ctx.fillStyle = color;
  ctx.globalAlpha = alpha;
  ctx.font = `400 ${fontSize}px "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`;
  ctx.textBaseline = "top";

  const lines = HERO_CODE_SNIPPET.split("\n");
  for (let c = 0; c < cols; c++) {
    const x = padX + c * (colW + gap);
    const lineOffset = (c * 13) % lines.length;
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, 0, colW, height);
    ctx.clip();
    let y = 14;
    let i = 0;
    while (y < height + lineH) {
      const line = lines[(lineOffset + i) % lines.length];
      ctx.fillText(line, x, y);
      y += lineH;
      i++;
    }
    ctx.restore();
  }
}

export default function HeroCodeBackdrop() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;

    const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let dark = document.documentElement.getAttribute("data-theme") === "dark";

    const getPalette = () =>
      dark
        ? {
            rgb: [245 / 255, 244 / 255, 240 / 255] as [number, number, number],
            accent: [194 / 255, 75 / 255, 93 / 255] as [number, number, number],
            rest: 0.08,
            haze: 0.075,
            hoverInk: 0.34,
            hex: "#f5f4f0",
          }
        : {
            rgb: [20 / 255, 20 / 255, 20 / 255] as [number, number, number],
            accent: [110 / 255, 29 / 255, 42 / 255] as [number, number, number],
            rest: 0.06,
            haze: 0.075,
            hoverInk: 0.32,
            hex: "#141414",
          };

    const atlasCanvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl", {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
    });

    // Fallback to clean 2D code backdrop if WebGL is unavailable
    if (!gl) {
      wrap.dataset.renderer = "2d";
      const render2d = () => {
        const rect = wrap.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const pal = getPalette();
        drawCodeColumns(canvas, rect.width, rect.height, dpr, pal.hex, pal.rest + 0.025);
      };
      const ro = new ResizeObserver(render2d);
      ro.observe(wrap);
      const mo = new MutationObserver(() => {
        dark = document.documentElement.getAttribute("data-theme") === "dark";
        render2d();
      });
      mo.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-theme"],
      });
      render2d();
      return () => {
        ro.disconnect();
        mo.disconnect();
      };
    }

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
    const prog = gl.createProgram();
    if (!vs || !fs || !prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;

    gl.useProgram(prog);
    wrap.dataset.renderer = "webgl";

    const quad = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );
    const posLoc = gl.getAttribLocation(prog, "position");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    const uSize = gl.getUniformLocation(prog, "size");
    const uCell = gl.getUniformLocation(prog, "cell");
    const uDpr = gl.getUniformLocation(prog, "dpr");
    const uTime = gl.getUniformLocation(prog, "time");
    const uRest = gl.getUniformLocation(prog, "rest");
    const uHaze = gl.getUniformLocation(prog, "haze");
    const uHoverInk = gl.getUniformLocation(prog, "hoverInk");
    const uPointer = gl.getUniformLocation(prog, "pointer");
    const uActivity = gl.getUniformLocation(prog, "activity");
    const uDrift = gl.getUniformLocation(prog, "drift");
    const uColor = gl.getUniformLocation(prog, "color");
    const uAccent = gl.getUniformLocation(prog, "accent");
    const uWaves = gl.getUniformLocation(prog, "waves");
    const uTrail = gl.getUniformLocation(prog, "trail");

    let width = 1;
    let height = 1;
    let dpr = 1;
    let time = 0;
    let lastTs = 0;
    let rafId = 0;
    let inView = true;

    const pointer = { x: -999, y: -999, targetX: -999, targetY: -999, active: 0, targetActive: 0 };
    let activity = 0;
    const waves: { x: number; y: number; r: number; a: number }[] = [];
    const trail: { x: number; y: number; r: number; a: number }[] = [];
    const waveData = new Float32Array(24);
    const trailData = new Float32Array(32);

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);

      drawCodeColumns(atlasCanvas, width, height, dpr, "#000000", 1);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlasCanvas);
      render(0);
    };

    const render = (dt: number) => {
      time += dt;
      const pal = getPalette();

      pointer.x += (pointer.targetX - pointer.x) * Math.min(1, dt * 12);
      pointer.y += (pointer.targetY - pointer.y) * Math.min(1, dt * 12);
      pointer.active += (pointer.targetActive - pointer.active) * Math.min(1, dt * 6);
      activity = Math.max(0, activity - dt * 0.65);

      waveData.fill(0);
      for (let i = waves.length - 1; i >= 0; i--) {
        waves[i].r += dt * 260;
        waves[i].a -= dt * 0.72;
        if (waves[i].a <= 0) waves.splice(i, 1);
      }
      for (let i = 0; i < Math.min(6, waves.length); i++) {
        waveData[i * 4] = waves[i].x;
        waveData[i * 4 + 1] = waves[i].y;
        waveData[i * 4 + 2] = waves[i].r;
        waveData[i * 4 + 3] = waves[i].a;
      }

      trailData.fill(0);
      for (let i = trail.length - 1; i >= 0; i--) {
        trail[i].a -= dt * 0.85;
        trail[i].r += dt * 12;
        if (trail[i].a <= 0) trail.splice(i, 1);
      }
      for (let i = 0; i < Math.min(8, trail.length); i++) {
        trailData[i * 4] = trail[i].x;
        trailData[i * 4 + 1] = trail[i].y;
        trailData[i * 4 + 2] = trail[i].r;
        trailData[i * 4 + 3] = trail[i].a;
      }

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(uSize, canvas.width, canvas.height);
      gl.uniform2f(uCell, 1.0 * dpr, 1.0 * dpr);
      gl.uniform1f(uDpr, dpr);
      gl.uniform1f(uTime, time);
      gl.uniform1f(uRest, pal.rest);
      gl.uniform1f(uHaze, pal.haze);
      gl.uniform1f(uHoverInk, pal.hoverInk);
      gl.uniform3f(uPointer, pointer.x, pointer.y, pointer.active);
      gl.uniform1f(uActivity, activity);
      gl.uniform2f(uDrift, Math.sin(time * 0.14) * 28, Math.cos(time * 0.11) * 18);
      gl.uniform3f(uColor, pal.rgb[0], pal.rgb[1], pal.rgb[2]);
      gl.uniform3f(uAccent, pal.accent[0], pal.accent[1], pal.accent[2]);
      gl.uniform4fv(uWaves, waveData);
      gl.uniform4fv(uTrail, trailData);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    const loop = (ts: number) => {
      if (!inView || document.hidden || mqReduce.matches) {
        rafId = 0;
        lastTs = 0;
        return;
      }
      const dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0.016;
      lastTs = ts;
      render(dt);
      rafId = requestAnimationFrame(loop);
    };

    const ensureLoop = () => {
      if (!rafId && inView && !document.hidden && !mqReduce.matches) {
        rafId = requestAnimationFrame(loop);
      }
    };

    let lastTrail = 0;
    const onPointerMove = (e: PointerEvent) => {
      const rect = wrap.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (y < 0 || y > rect.height || x < 0 || x > rect.width) {
        pointer.targetActive = 0;
        return;
      }
      pointer.targetX = x;
      pointer.targetY = y;
      pointer.targetActive = 1;
      activity = Math.min(1, activity + 0.18);
      const now = performance.now();
      if (now - lastTrail > 65) {
        lastTrail = now;
        trail.unshift({ x, y, r: 44, a: 0.72 });
        if (trail.length > 8) trail.pop();
      }
      ensureLoop();
    };

    const onPointerDown = (e: PointerEvent) => {
      const rect = wrap.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (y < 0 || y > rect.height) return;
      waves.unshift({ x, y, r: 8, a: 0.9 });
      if (waves.length > 6) waves.pop();
      ensureLoop();
    };

    const onPointerLeave = () => {
      pointer.targetActive = 0;
    };

    const io = new IntersectionObserver((entries) => {
      inView = entries[0]?.isIntersecting ?? false;
      if (inView) ensureLoop();
    });
    io.observe(wrap);

    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    const mo = new MutationObserver(() => {
      dark = document.documentElement.getAttribute("data-theme") === "dark";
      render(0);
    });
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", ensureLoop);

    resize();
    document.fonts.ready.then(resize);
    ensureLoop();

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      mo.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", ensureLoop);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="hero-code-backdrop pointer-events-none select-none absolute top-0 left-1/2 -translate-x-1/2 w-screen h-[100svh] z-0 overflow-hidden"
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
}
