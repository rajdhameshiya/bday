"use client";

import { AnimatePresence, motion } from "framer-motion";
import { RefreshCw, WandSparkles } from "lucide-react";
import { useMemo, useState } from "react";

export default function WishGenerator({ wishes }: { wishes: string[] }) {
  const order = useMemo(() => wishes.map((_, index) => index).sort((a, b) => seeded(a) - seeded(b)), [wishes]);
  const [step, setStep] = useState(0);
  const index = order[step % order.length];

  return (
    <section className="section-screen px-4 py-[calc(env(safe-area-inset-top)+1.2rem)]" data-confetti>
      <div className="mx-auto flex min-h-svh max-w-md flex-col justify-center">
        <motion.div className="wish-panel p-5" initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.45 }}>
          <div className="mb-8 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-[#f6d58b]">
            <WandSparkles className="h-5 w-5" />
          </div>
          <p className="eyebrow text-left">chapter five</p>
          <h2 className="section-title text-left">Birthday Wish Generator</h2>
          <AnimatePresence mode="wait">
            <motion.p key={index} className="mt-8 min-h-[12rem] text-[1.55rem] leading-9 text-white" initial={{ opacity: 0, y: 18, filter: "blur(10px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -12, filter: "blur(8px)" }} transition={{ duration: 0.42 }}>
              {wishes[index]}
            </motion.p>
          </AnimatePresence>
          <button className="mt-8 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-white text-[15px] font-semibold text-[#090910] active:scale-[.98]" type="button" onClick={() => setStep((current) => current + 1)}>
            <RefreshCw className="h-4 w-4" />
            Generate another wish
          </button>
          <p className="mt-4 text-center text-xs text-white/45">{Math.min(step + 1, wishes.length)} of {wishes.length} before repeats</p>
        </motion.div>
      </div>
    </section>
  );
}

function seeded(value: number) {
  const x = Math.sin((value + 1) * 999.91) * 10000;
  return x - Math.floor(x);
}
