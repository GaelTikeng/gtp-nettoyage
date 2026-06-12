"use client";

import { useEffect, useRef } from "react";

type Bubble = {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  hue: "white" | "cyan" | "green";
};

const TINTS = {
  white: "255, 255, 255",
  cyan: "0, 174, 239",
  green: "91, 191, 42",
} as const;

/**
 * Playful soap bubbles: a stream rises ambiently, and extra bubbles
 * spawn under the cursor / finger as it moves over the hero.
 * Canvas overlays its parent section (parent must be position:relative).
 */
export default function HeroBubbles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let bubbles: Bubble[] = [];
    let raf = 0;
    let lastSpawn = 0;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      canvas.width = parent.clientWidth * dpr;
      canvas.height = parent.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(parent);

    const hues: Bubble["hue"][] = ["white", "white", "cyan", "green"];
    const spawn = (x: number, y: number, burst = false) => {
      const n = burst ? 2 : 1;
      for (let i = 0; i < n; i++) {
        const maxLife = 90 + Math.random() * 120;
        bubbles.push({
          x: x + (Math.random() - 0.5) * 30,
          y: y + (Math.random() - 0.5) * 16,
          r: 3 + Math.random() * (burst ? 14 : 9),
          vx: (Math.random() - 0.5) * 0.7,
          vy: -(0.5 + Math.random() * 1.3),
          life: 0,
          maxLife,
          hue: hues[(Math.random() * hues.length) | 0],
        });
      }
      if (bubbles.length > 140) bubbles = bubbles.slice(-140);
    };

    /* Cursor / touch trail */
    const onMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastSpawn < 28) return; // throttle
      lastSpawn = now;
      const rect = parent.getBoundingClientRect();
      spawn(e.clientX - rect.left, e.clientY - rect.top, true);
    };
    parent.addEventListener("pointermove", onMove, { passive: true });

    /* Ambient stream from the bottom */
    const ambient = window.setInterval(() => {
      spawn(Math.random() * parent.clientWidth, parent.clientHeight + 10);
    }, 320);

    const tick = () => {
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      ctx.clearRect(0, 0, w, h);

      for (const b of bubbles) {
        b.life++;
        b.x += b.vx + Math.sin((b.life + b.r * 10) * 0.05) * 0.4;
        b.y += b.vy;

        const t = b.life / b.maxLife;
        const alpha = t < 0.1 ? t * 10 : 1 - t; // fade in, then out
        if (alpha <= 0) continue;

        const tint = TINTS[b.hue];
        // bubble body
        const g = ctx.createRadialGradient(
          b.x - b.r * 0.35,
          b.y - b.r * 0.35,
          b.r * 0.1,
          b.x,
          b.y,
          b.r
        );
        g.addColorStop(0, `rgba(${tint}, ${0.5 * alpha})`);
        g.addColorStop(0.7, `rgba(${tint}, ${0.12 * alpha})`);
        g.addColorStop(1, `rgba(${tint}, ${0.28 * alpha})`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();

        // glossy highlight
        ctx.fillStyle = `rgba(255, 255, 255, ${0.55 * alpha})`;
        ctx.beginPath();
        ctx.arc(b.x - b.r * 0.35, b.y - b.r * 0.4, b.r * 0.18, 0, Math.PI * 2);
        ctx.fill();
      }

      bubbles = bubbles.filter((b) => b.life < b.maxLife && b.y > -30);
      raf = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      clearInterval(ambient);
      ro.disconnect();
      parent.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-10 h-full w-full"
      aria-hidden
    />
  );
}
