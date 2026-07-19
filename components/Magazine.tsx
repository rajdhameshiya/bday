"use client";

import { motion, useInView } from "framer-motion";
import { Award, Crown, Smile } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { magazineStats } from "@/data/siteConfig";

export default function Magazine({ name }: { name: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });

  return (
    <section className="section-screen overflow-hidden px-4 py-[calc(env(safe-area-inset-top)+1rem)]">
      <div className="magazine-shell mx-auto grid max-w-md gap-3">
        <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex items-end justify-between gap-3">
          <div>
            <p className="eyebrow text-left">chapter two</p>
            <h2 className="magazine-title font-serifish font-semibold text-white">The Extraordinary Issue</h2>
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/42">special edition</p>
          </div>
          <Crown className="mb-1 h-8 w-8 shrink-0 text-[#f6d58b]" />
        </motion.div>
        <div className="magazine-layout grid gap-3">
          <motion.div className="magazine-cover" initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <div className="magazine-art" aria-hidden="true">
              <div className="magazine-moon" />
              <div className="magazine-silhouette" />
            </div>
            <span>{name}</span>
          </motion.div>
          <div ref={ref} className="magazine-stats-grid grid gap-2">
            {magazineStats.slice(0, 3).map((stat, index) => (
              <StatCard key={stat.label} stat={stat} active={inView} delay={index * 80} />
            ))}
          </div>
        </div>
        <div className="magazine-stats-grid grid gap-2">
          {magazineStats.slice(3).map((stat, index) => <StatCard key={stat.label} stat={stat} active={inView} delay={index * 120} wide />)}
        </div>
        <motion.div className="glass-card magazine-note flex items-center gap-3 p-3" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/10 text-[#f3b7cc]"><Smile className="h-5 w-5" /></div>
          <p className="text-[13px] leading-5 text-white/72">A limited-run birthday cover story about a person with unreasonable amounts of heart.</p>
        </motion.div>
      </div>
    </section>
  );
}

function StatCard({ stat, active, delay = 0, wide = false }: { stat: { label: string; value: number; suffix: string }; active: boolean; delay?: number; wide?: boolean }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;
    const start = performance.now() + delay;
    let raf = 0;
    const tick = (now: number) => {
      const progress = Math.min(1, Math.max(0, (now - start) / 900));
      setValue(Math.round(stat.value * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, delay, stat.value]);

  return (
    <motion.article className={`mag-card ${wide ? "mag-card-wide" : ""}`} whileTap={{ scale: 0.98 }}>
      <Award className="h-4 w-4 text-[#f6d58b]" />
      <strong>{value}{stat.suffix}</strong>
      <span>{stat.label}</span>
    </motion.article>
  );
}
