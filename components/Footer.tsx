"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <section className="section-screen relative grid place-items-center overflow-hidden bg-black px-5 py-[calc(env(safe-area-inset-top)+2rem)]">
      <div className="final-glow" aria-hidden="true" />
      <motion.div className="relative z-10 mx-auto max-w-md text-center" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, amount: 0.65 }} transition={{ duration: 0.9 }}>
        <motion.p className="final-line" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>Some people simply exist.</motion.p>
        <motion.p className="final-line" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.45 }}>Others make the world a little brighter by being in it.</motion.p>
        <motion.p className="mt-10 text-4xl font-semibold text-white" initial={{ opacity: 0, filter: "blur(12px)" }} whileInView={{ opacity: 1, filter: "blur(0px)" }} viewport={{ once: true }} transition={{ delay: 0.8, duration: 0.8 }}>Happy Birthday.</motion.p>
        <motion.p className="mt-5 text-2xl text-white/72" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 1.15 }}>Keep shining.</motion.p>
        <motion.div className="mx-auto mt-10 grid h-14 w-14 place-items-center rounded-full border border-white/10 bg-white/[0.06]" animate={{ scale: [1, 1.08, 1] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}>
          <Heart className="h-6 w-6 fill-[#f3b7cc] text-[#f3b7cc]" />
        </motion.div>
      </motion.div>
    </section>
  );
}
