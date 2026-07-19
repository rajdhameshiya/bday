"use client";

import { motion } from "framer-motion";

export default function SectionHeading({
  kicker,
  title,
  copy,
  compact = false,
}: {
  kicker: string;
  title: string;
  copy: string;
  compact?: boolean;
}) {
  return (
    <motion.div
      className={`mx-auto max-w-md text-center ${compact ? "pt-5" : "pt-8"}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.55 }}
      transition={{ duration: 0.65 }}
    >
      <p className="eyebrow">{kicker}</p>
      <h2 className="section-title">{title}</h2>
      <p className={compact ? "section-copy section-copy-compact" : "section-copy"}>{copy}</p>
    </motion.div>
  );
}
