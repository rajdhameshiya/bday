"use client";

import { motion } from "framer-motion";
import { Compass, Flame, Gem, HandHeart, Heart, Rocket, Shield, Sparkles } from "lucide-react";
import { traits } from "@/data/siteConfig";
import SectionHeading from "./SectionHeading";

const icons = { sparkles: Sparkles, shield: Shield, heart: Heart, compass: Compass, gem: Gem, flame: Flame, rocket: Rocket, handHeart: HandHeart };

export default function Traits() {
  return (
    <section id="traits" className="section-screen px-4 py-[calc(env(safe-area-inset-top)+1.2rem)]">
      <SectionHeading kicker="chapter one" title="The Things That Make You... You" copy="Eight small windows into the person everyone is lucky to know." compact />
      <div className="traits-grid mx-auto mt-4 grid max-w-md grid-cols-2 gap-2.5">
        {traits.map((trait, index) => {
          const Icon = icons[trait.icon as keyof typeof icons];
          return (
            <motion.article
              key={trait.title}
              className="glass-card trait-card p-3"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: index * 0.04 }}
            >
              <div className="mb-2 grid h-9 w-9 place-items-center rounded-full bg-white/10 text-[#f6d58b]">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="text-base font-semibold text-white">{trait.title}</h3>
              <p className="mt-1.5 line-clamp-[4] text-[12px] leading-[1.35] text-white/67">{trait.copy}</p>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
