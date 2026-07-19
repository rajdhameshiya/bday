"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { PenLine } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function Letter({ text, signature }: { name: string; text: string; signature: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.45 });
  const reduceMotion = useReducedMotion();
  const [shown, setShown] = useState("");
  const visibleText = reduceMotion && inView ? text : shown;

  useEffect(() => {
    if (!inView) return;
    if (reduceMotion) return;
    let index = 0;
    const timer = window.setInterval(() => {
      index += 2;
      setShown(text.slice(0, index));
      if (index >= text.length) window.clearInterval(timer);
    }, 24);
    return () => window.clearInterval(timer);
  }, [inView, reduceMotion, text]);

  return (
    <section className="section-screen px-4 py-[calc(env(safe-area-inset-top)+1.2rem)]">
      <div className="mx-auto flex min-h-svh max-w-md items-center">
        <motion.div ref={ref} className="paper-panel relative w-full p-6" initial={{ opacity: 0, y: 28, rotateX: 8 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }} viewport={{ once: true, amount: 0.45 }} transition={{ duration: 0.75 }}>
          <div className="mb-5 flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#6d5f69]">private letter</p>
            <PenLine className="h-5 w-5 text-[#9b7b62]" />
          </div>
          <p className="min-h-[26rem] whitespace-pre-line font-serifish text-[1.35rem] leading-8 text-[#21191d]">
            {visibleText}
            {visibleText.length < text.length ? <span className="typing-caret" /> : null}
          </p>
          <motion.p className="mt-8 text-right font-serifish text-xl text-[#4a313a]" initial={{ opacity: 0 }} animate={visibleText.length >= text.length ? { opacity: 1 } : { opacity: 0 }}>
            -{signature}
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
