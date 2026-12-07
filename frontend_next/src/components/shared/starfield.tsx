"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type Star = { x: number; y: number; r: number; phase: number; speed: number; drift: number };
type Meteor = { x: number; y: number; vx: number; vy: number; life: number };

// Dark mode only: the canvas is `hidden dark:block`, so it never draws in light mode.
const COLOR = "255, 255, 255";
const DENSITY = 5000; // px² per star
const METEOR_EVERY = [3500, 8000]; // ms, random in range

/**
 * Twinkling, slowly drifting stars with the occasional shooting star.
 * Pauses when off screen or the tab is hidden; draws a single still frame for reduced motion.
 */
export function Starfield({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let stars: Star[] = [];
    let meteor: Meteor | null = null;
    let nextMeteor = 0;
    let raf = 0;
    let last = 0;
    let visible = true;

    const scheduleMeteor = (now: number) => {
      nextMeteor = now + METEOR_EVERY[0] + Math.random() * (METEOR_EVERY[1] - METEOR_EVERY[0]);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = Array.from({ length: Math.round((w * h) / DENSITY) }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.2 + 0.3,
        phase: Math.random() * Math.PI * 2,
        speed: 0.6 + Math.random() * 1.8,
        drift: 2 + Math.random() * 6, // px per second, upward
      }));
      if (reduced) draw(0, 0);
    };

    const draw = (now: number, dt: number) => {
      ctx.clearRect(0, 0, w, h);

      for (const s of stars) {
        if (!reduced) {
          s.y -= s.drift * dt;
          if (s.y < -2) {
            s.y = h + 2;
            s.x = Math.random() * w;
          }
        }
        const twinkle = reduced ? 0.7 : 0.25 + 0.75 * (0.5 + 0.5 * Math.sin((now / 1000) * s.speed + s.phase));
        ctx.globalAlpha = twinkle;
        ctx.fillStyle = `rgb(${COLOR})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (reduced) return;

      if (!meteor && now >= nextMeteor) {
        const speed = 700 + Math.random() * 400;
        const angle = (Math.PI / 180) * (150 + Math.random() * 20); // down-left
        meteor = {
          x: w * (0.4 + Math.random() * 0.6),
          y: h * Math.random() * 0.4,
          vx: Math.cos(angle) * speed,
          vy: Math.abs(Math.sin(angle)) * speed,
          life: 1,
        };
      }

      if (meteor) {
        meteor.x += meteor.vx * dt;
        meteor.y += meteor.vy * dt;
        meteor.life -= dt * 0.9;
        const tailX = meteor.x - meteor.vx * 0.15;
        const tailY = meteor.y - meteor.vy * 0.15;
        const grad = ctx.createLinearGradient(meteor.x, meteor.y, tailX, tailY);
        grad.addColorStop(0, `rgba(${COLOR}, ${Math.max(meteor.life, 0)})`);
        grad.addColorStop(1, `rgba(${COLOR}, 0)`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(meteor.x, meteor.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        if (meteor.life <= 0 || meteor.x < -50 || meteor.y > h + 50) {
          meteor = null;
          scheduleMeteor(now);
        }
      }
    };

    const loop = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      draw(now, dt);
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (reduced || raf || !visible || document.hidden) return;
      last = 0;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    // In light mode the canvas is display:none (size 0, no stars). Switching to dark shows it,
    // and the ResizeObserver below rebuilds the stars and redraws.
    resize();
    scheduleMeteor(performance.now());
    start();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const viewObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    viewObserver.observe(canvas);

    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stop();
      resizeObserver.disconnect();
      viewObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={cn("pointer-events-none size-full", className)} />;
}
