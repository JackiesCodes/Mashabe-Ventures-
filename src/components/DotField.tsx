"use client";

import { useEffect, useRef } from "react";

/**
 * Drifting clusters of square dots behind the hero, cleared around the headline.
 * Static for visitors who prefer reduced motion; paused while off screen.
 */
export function DotField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Seeded value noise
    let seed = 7;
    const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const perm = Array.from({ length: 512 }, rand);
    const hash = (x: number, y: number) => perm[((x * 73856093) ^ (y * 19349663)) & 511] ?? 0;
    const smooth = (t: number) => t * t * (3 - 2 * t);
    const noise = (x: number, y: number) => {
      const xi = Math.floor(x), yi = Math.floor(y);
      const xf = smooth(x - xi), yf = smooth(y - yi);
      const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
      return a + (b - a) * xf + (c - a) * yf + (a - b - c + d) * xf * yf;
    };
    const fbm = (x: number, y: number) => noise(x, y) * 0.65 + noise(x * 2.3, y * 2.3) * 0.35;

    let w = 0, h = 0, step = 7, size = 2.6;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      step = w < 600 ? 6 : 7;
      size = w < 600 ? 2 : 2.6;
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#111";
      const cx = w / 2, cy = h * 0.36;
      const rx = Math.min(w * 0.34, 430), ry = h * 0.3;
      const drift = t * 0.00004;
      for (let y = step; y < h - step; y += step) {
        for (let x = step; x < w - step; x += step) {
          const n = fbm(x / 150 + drift, y / 90);
          if (n < 0.52) continue;
          const dx = (x - cx) / rx, dy = (y - cy) / ry;
          const clear = Math.min(1, Math.max(0, (Math.hypot(dx, dy) - 0.85) / 0.6));
          const fade = Math.min(1, (h * 0.82 - y) / (h * 0.25), (y - h * 0.04) / (h * 0.2));
          const a = (n - 0.52) * 3.2 * clear * Math.max(0, fade);
          if (a < 0.03) continue;
          ctx.globalAlpha = Math.min(0.55, a);
          ctx.fillRect(x, y, size, size);
        }
      }
      ctx.globalAlpha = 1;
    };

    resize();
    draw(0);
    let last = 0, visible = true, frame = 0;
    const onResize = () => { resize(); draw(last); };
    window.addEventListener("resize", onResize);

    let io: IntersectionObserver | undefined;
    if (!reduce) {
      io = new IntersectionObserver((e) => { visible = e[0]?.isIntersecting ?? true; });
      io.observe(canvas);
      const loop = (t: number) => {
        if (visible && t - last > 50) { draw(t); last = t; }
        frame = requestAnimationFrame(loop);
      };
      frame = requestAnimationFrame(loop);
    }
    return () => {
      cancelAnimationFrame(frame);
      io?.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full" />;
}
