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
  drift: number;
};

type Props = {
  /** 1 = normal (page heroes), lower = calmer (accueil). */
  density?: number;
};

/**
 * Realistic soap bubbles drawn on canvas: transparent body, thin
 * iridescent rim and glossy highlights. A gentle ambient stream rises,
 * and a few bubbles spawn under the cursor / finger as it moves.
 * Parent section must be position:relative.
 */
export default function HeroBubbles({ density = 1 }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const MAX = Math.round(60 * density);
    const THROTTLE = 70 / density; // ms between cursor spawns
    const AMBIENT = 700 / density; // ms between ambient spawns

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

    const spawn = (x: number, y: number, small = false) => {
      bubbles.push({
        x: x + (Math.random() - 0.5) * 24,
        y: y + (Math.random() - 0.5) * 12,
        r: small ? 4 + Math.random() * 10 : 8 + Math.random() * 22,
        vx: (Math.random() - 0.5) * 0.5,
        vy: -(0.35 + Math.random() * 0.9),
        life: 0,
        maxLife: 140 + Math.random() * 160,
        drift: Math.random() * Math.PI * 2,
      });
      if (bubbles.length > MAX) bubbles = bubbles.slice(-MAX);
    };

    /* Cursor / touch trail — sparse */
    const onMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastSpawn < THROTTLE) return;
      lastSpawn = now;
      const rect = parent.getBoundingClientRect();
      spawn(e.clientX - rect.left, e.clientY - rect.top, true);
    };
    parent.addEventListener("pointermove", onMove, { passive: true });

    /* Gentle ambient stream from the bottom */
    const ambient = window.setInterval(() => {
      spawn(Math.random() * parent.clientWidth, parent.clientHeight + 20);
    }, AMBIENT);

    const supportsConic = typeof ctx.createConicGradient === "function";

    const drawBubble = (b: Bubble, alpha: number) => {
      const { x, y, r } = b;

      /* Body: almost fully transparent, faint film */
      const body = ctx.createRadialGradient(x, y, r * 0.55, x, y, r);
      body.addColorStop(0, `rgba(255, 255, 255, ${0.03 * alpha})`);
      body.addColorStop(0.85, `rgba(255, 255, 255, ${0.07 * alpha})`);
      body.addColorStop(1, `rgba(255, 255, 255, ${0.16 * alpha})`);
      ctx.fillStyle = body;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();

      /* Iridescent rim — soap film colors rotating slowly with life */
      ctx.lineWidth = Math.max(1, r * 0.09);
      if (supportsConic) {
        const rot = b.drift + b.life * 0.01;
        const rim = ctx.createConicGradient(rot, x, y);
        rim.addColorStop(0, `rgba(140, 220, 255, ${0.5 * alpha})`);
        rim.addColorStop(0.25, `rgba(255, 160, 220, ${0.38 * alpha})`);
        rim.addColorStop(0.5, `rgba(170, 255, 180, ${0.4 * alpha})`);
        rim.addColorStop(0.75, `rgba(200, 170, 255, ${0.38 * alpha})`);
        rim.addColorStop(1, `rgba(140, 220, 255, ${0.5 * alpha})`);
        ctx.strokeStyle = rim;
      } else {
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.4 * alpha})`;
      }
      ctx.beginPath();
      ctx.arc(x, y, r - ctx.lineWidth / 2, 0, Math.PI * 2);
      ctx.stroke();

      /* Primary glossy highlight (top-left) */
      ctx.fillStyle = `rgba(255, 255, 255, ${0.75 * alpha})`;
      ctx.beginPath();
      ctx.ellipse(
        x - r * 0.38,
        y - r * 0.42,
        r * 0.16,
        r * 0.09,
        -Math.PI / 4,
        0,
        Math.PI * 2
      );
      ctx.fill();

      /* Tiny counter-highlight (bottom-right) */
      ctx.fillStyle = `rgba(255, 255, 255, ${0.3 * alpha})`;
      ctx.beginPath();
      ctx.arc(x + r * 0.4, y + r * 0.45, r * 0.06, 0, Math.PI * 2);
      ctx.fill();
    };

    const tick = () => {
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      ctx.clearRect(0, 0, w, h);

      for (const b of bubbles) {
        b.life++;
        b.x += b.vx + Math.sin(b.drift + b.life * 0.03) * 0.3;
        b.y += b.vy;

        const t = b.life / b.maxLife;
        const alpha = t < 0.08 ? t * 12.5 : t > 0.85 ? (1 - t) * 6.7 : 1;
        if (alpha <= 0) continue;
        drawBubble(b, Math.min(1, alpha));
      }

      bubbles = bubbles.filter((b) => b.life < b.maxLife && b.y > -40);
      raf = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      clearInterval(ambient);
      ro.disconnect();
      parent.removeEventListener("pointermove", onMove);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-10 h-full w-full"
      aria-hidden
    />
  );
}
