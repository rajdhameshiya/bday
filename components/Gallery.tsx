"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

type Photo = { src: string; alt: string; caption: string };

export default function Gallery({ photos }: { photos: Photo[] }) {
  const [active, setActive] = useState<number | null>(null);
  const scrollerRef = useRef<HTMLDivElement | null>(null);

  const scrollByCard = (direction: number) => {
    scrollerRef.current?.scrollBy({ left: direction * Math.min(window.innerWidth * 0.82, 340), behavior: "smooth" });
  };

  return (
    <section id="gallery" className="section-screen relative overflow-hidden px-4 py-[calc(env(safe-area-inset-top)+1.5rem)]">
      <SectionHeading kicker="chapter one" title="A Gallery of Little Galaxies" copy="Swipe through the moments. Tap any card to hold it closer." />
      <div className="relative mt-6">
        <div ref={scrollerRef} className="no-scrollbar flex snap-x gap-4 overflow-x-auto pb-8 pt-2">
          {photos.map((photo, index) => (
            <motion.button
              key={photo.src}
              className="polaroid-card group relative min-w-[78vw] snap-center touch-pan-x text-left sm:min-w-[310px]"
              type="button"
              onClick={() => setActive(index)}
              initial={{ opacity: 0, y: 34, rotate: index % 2 ? 2 : -2 }}
              whileInView={{ opacity: 1, y: 0, rotate: index % 2 ? 1.4 : -1.4 }}
              whileHover={{ scale: 1.035, rotate: index % 2 ? 3.5 : -3.5 }}
              whileTap={{ scale: 0.985 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.58, delay: index * 0.035 }}
            >
              <Image src={photo.src} alt={photo.alt} width={720} height={900} loading={index < 2 ? "eager" : "lazy"} className="aspect-[4/5] w-full rounded-[1.15rem] object-cover" sizes="(max-width: 640px) 78vw, 310px" />
              <span className="mt-4 block text-[15px] leading-6 text-[#15151a]">{photo.caption}</span>
            </motion.button>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-[#07070c]" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[#07070c]" />
      </div>
      <div className="mt-1 flex justify-center gap-3">
        <button className="icon-button" type="button" aria-label="Previous photo" onClick={() => scrollByCard(-1)}><ChevronLeft className="h-5 w-5" /></button>
        <button className="icon-button" type="button" aria-label="Next photo" onClick={() => scrollByCard(1)}><ChevronRight className="h-5 w-5" /></button>
      </div>
      <Lightbox photos={photos} active={active} setActive={setActive} />
    </section>
  );
}

function Lightbox({ photos, active, setActive }: { photos: Photo[]; active: number | null; setActive: (index: number | null) => void }) {
  const photo = active === null ? null : photos[active];
  const [scale, setScale] = useState(1);
  const touches = useRef<Map<number, PointerEvent>>(new Map());
  const pinchStart = useRef(1);

  useEffect(() => {
    if (active === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight") {
        setScale(1);
        setActive((active + 1) % photos.length);
      }
      if (event.key === "ArrowLeft") {
        setScale(1);
        setActive((active - 1 + photos.length) % photos.length);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, photos.length, setActive]);

  const handlers = useMemo(() => ({
    onPointerDown: (event: React.PointerEvent) => {
      touches.current.set(event.pointerId, event.nativeEvent);
      if (touches.current.size === 2) pinchStart.current = distance([...touches.current.values()]);
    },
    onPointerMove: (event: React.PointerEvent) => {
      if (!touches.current.has(event.pointerId)) return;
      touches.current.set(event.pointerId, event.nativeEvent);
      if (touches.current.size === 2) {
        const next = distance([...touches.current.values()]) / pinchStart.current;
        setScale(Math.min(2.6, Math.max(1, next)));
      }
    },
    onPointerUp: (event: React.PointerEvent) => touches.current.delete(event.pointerId),
  }), []);

  return (
    <AnimatePresence>
      {photo && active !== null ? (
        <motion.div className="fixed inset-0 z-50 grid place-items-center bg-black/86 p-4 backdrop-blur-2xl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <button className="absolute right-4 top-[calc(env(safe-area-inset-top)+1rem)] z-10 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white backdrop-blur-xl" type="button" aria-label="Close gallery" onClick={() => setActive(null)}>
            <X className="h-5 w-5" />
          </button>
          <motion.div className="w-full max-w-md" initial={{ y: 26, scale: 0.96 }} animate={{ y: 0, scale: 1 }} exit={{ y: 20, scale: 0.98 }}>
            <div key={photo.src} className="touch-none overflow-hidden rounded-[1.5rem] border border-white/12 bg-white/6" {...handlers}>
              <Image src={photo.src} alt={photo.alt} width={900} height={1125} priority className="max-h-[72svh] w-full object-contain transition-transform" style={{ transform: `scale(${scale})` }} sizes="100vw" />
            </div>
            <p className="mx-auto mt-5 max-w-xs text-center text-base leading-7 text-white/78">{photo.caption}</p>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function distance(events: PointerEvent[]) {
  const [a, b] = events;
  return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
}

export function SectionHeading({ kicker, title, copy }: { kicker: string; title: string; copy: string }) {
  return (
    <motion.div className="mx-auto max-w-md pt-8 text-center" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.55 }} transition={{ duration: 0.65 }}>
      <p className="eyebrow">{kicker}</p>
      <h2 className="section-title">{title}</h2>
      <p className="section-copy">{copy}</p>
    </motion.div>
  );
}
