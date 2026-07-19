"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useRef } from "react";

export default function Hero({ name }: { name: string }) {
  const ref = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 90]);

  const begin = () => document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section ref={ref} className="section-screen hero-section overflow-hidden">
      <div className="stars-field" aria-hidden="true" />
      <motion.div style={{ y }} className="relative z-10 mx-auto flex min-h-svh w-full max-w-xl flex-col justify-center px-5 pb-[calc(env(safe-area-inset-bottom)+2rem)] pt-[calc(env(safe-area-inset-top)+4rem)]">
        <motion.p className="eyebrow" initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
          A story celebrating an extraordinary person
        </motion.p>
        <div className="mt-6 space-y-3">
          <RevealLine delay={0.1}>Happy Birthday</RevealLine>
          <RevealLine delay={0.55} accent>{name}</RevealLine>
        </div>
        <motion.p
          className="mt-8 max-w-[19rem] text-balance text-xl leading-8 text-white/76"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1, duration: 0.75 }}
        >
          Today isn&apos;t just about celebrating another year. It&apos;s about celebrating the person you&apos;ve become.
        </motion.p>
        <motion.button
          className="mt-10 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-white px-6 text-[15px] font-semibold text-[#090910] shadow-[0_22px_70px_rgba(246,213,139,.22)] active:scale-[.98] sm:w-auto"
          type="button"
          onClick={begin}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1.25, duration: 0.65 }}
        >
          Begin the Journey
          <ChevronDown className="h-4 w-4" />
        </motion.button>
      </motion.div>
    </section>
  );
}

function RevealLine({ children, delay, accent = false }: { children: React.ReactNode; delay: number; accent?: boolean }) {
  return (
    <motion.h1
      className={accent ? "hero-name" : "hero-title"}
      initial={{ opacity: 0, y: 28, filter: "blur(14px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.h1>
  );
}
