"use client";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { Award, Crown, Smile } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { magazineStats } from "@/data/siteConfig";

export default function Magazine({ name }: { name: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });

  return (
    <section className="section-screen overflow-hidden px-4 py-[calc(env(safe-area-inset-top)+1.4rem)]">
      <div className="mx-auto grid max-w-md gap-5 pt-8">
        <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-left">special edition</p>
            <h2 className="font-serifish text-[3.1rem] font-semibold leading-[.9] text-white">The Extraordinary Issue</h2>
          </div>
          <Crown className="mb-1 h-9 w-9 text-[#f6d58b]" />
        </motion.div>
        <div className="grid grid-cols-[1.05fr_.95fr] gap-3">
          <motion.div className="magazine-cover" initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <Image src="/photos/photo-10.svg" alt={`Portrait placeholder for ${name}`} width={720} height={980} loading="lazy" className="h-full w-full object-cover" sizes="55vw" />
            <span>{name}</span>
          </motion.div>
          <div ref={ref} className="grid gap-3">
            {magazineStats.slice(0, 3).map((stat, index) => (
              <StatCard key={stat.label} stat={stat} active={inView} delay={index * 80} />
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {magazineStats.slice(3).map((stat, index) => <StatCard key={stat.label} stat={stat} active={inView} delay={index * 120} wide />)}
        </div>
        <motion.div className="glass-card flex items-center gap-3 p-4" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-[#f3b7cc]"><Smile className="h-5 w-5" /></div>
          <p className="text-sm leading-6 text-white/72">A limited-run birthday cover story about a person with unreasonable amounts of heart.</p>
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
    <motion.article className={`mag-card ${wide ? "min-h-[8rem]" : "min-h-[7.4rem]"}`} whileTap={{ scale: 0.98 }}>
      <Award className="h-4 w-4 text-[#f6d58b]" />
      <strong>{value}{stat.suffix}</strong>
      <span>{stat.label}</span>
    </motion.article>
  );
}
