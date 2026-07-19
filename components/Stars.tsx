"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Sparkle } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

type StarPoint = { x: number; y: number; r: number; glow: number };

export default function Stars({ compliments }: { compliments: string[] }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [opened, setOpened] = useState<Record<number, string>>({});
  const [toast, setToast] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();

  const stars = useMemo<StarPoint[]>(() => Array.from({ length: 46 }, (_, index) => ({
    x: (Math.sin(index * 12.989) * 43758.5453) % 1,
    y: (Math.sin(index * 78.233) * 24634.6345) % 1,
    r: 1.1 + (index % 5) * 0.38,
    glow: 0.35 + (index % 7) * 0.08,
  })).map((star) => ({ ...star, x: Math.abs(star.x), y: Math.abs(star.y) })), []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let frame = 0;
    let raf = 0;

    const resize = () => {
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const draw = () => {
      frame += 1;
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      context.clearRect(0, 0, width, height);
      stars.forEach((star, index) => {
        const pulse = reduceMotion ? 0 : Math.sin(frame * 0.025 + index) * 0.35;
        const active = opened[index];
        context.beginPath();
        context.fillStyle = active ? "#f6d58b" : `rgba(255,255,255,${star.glow + pulse * 0.18})`;
        context.shadowColor = active ? "#f6d58b" : "#92d7ff";
        context.shadowBlur = active ? 18 : 7;
        context.arc(star.x * width, star.y * height, star.r + (active ? 1.2 : 0), 0, Math.PI * 2);
        context.fill();
      });
      if (!reduceMotion) raf = requestAnimationFrame(draw);
    };

    window.addEventListener("resize", resize, { passive: true });
    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [opened, reduceMotion, stars]);

  const openStar = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const nearest = stars.reduce((best, star, index) => {
      const dx = star.x * rect.width - x;
      const dy = star.y * rect.height - y;
      const dist = Math.hypot(dx, dy);
      return dist < best.dist ? { index, dist } : best;
    }, { index: 0, dist: Infinity });
    if (nearest.dist > 46) return;
    const compliment = compliments[nearest.index % compliments.length];
    setOpened((current) => ({ ...current, [nearest.index]: compliment }));
    setToast(compliment);
  };

  return (
    <section className="section-screen relative overflow-hidden px-4 py-[calc(env(safe-area-inset-top)+1.2rem)]">
      <div className="mx-auto max-w-md pt-8 text-center">
        <p className="eyebrow">chapter four</p>
        <h2 className="section-title">Interactive Night Sky</h2>
        <p className="section-copy">Tap the stars. Each one carries something true.</p>
      </div>
      <div className="relative mx-auto mt-6 h-[58svh] max-h-[520px] max-w-md overflow-hidden rounded-[2rem] border border-white/10 bg-[#05060c] shadow-[0_24px_90px_rgba(0,0,0,.45)]">
        <canvas ref={canvasRef} className="h-full w-full touch-manipulation" onPointerDown={openStar} aria-label="Tap stars to reveal compliments" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#05060c]" />
        <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/8 px-3 py-2 text-xs text-white/70 backdrop-blur-xl">
          <Sparkle className="h-3.5 w-3.5 text-[#f6d58b]" />
          {Object.keys(opened).length}/30 opened
        </div>
      </div>
      <AnimatePresence>
        {toast ? (
          <motion.div className="pointer-events-none fixed inset-x-4 bottom-[calc(env(safe-area-inset-bottom)+1.2rem)] z-40 mx-auto max-w-sm rounded-3xl border border-white/12 bg-white/[0.09] p-4 text-center text-base leading-7 text-white shadow-2xl backdrop-blur-2xl" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 16 }} onAnimationComplete={() => window.setTimeout(() => setToast(null), 1300)}>
            {toast}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
