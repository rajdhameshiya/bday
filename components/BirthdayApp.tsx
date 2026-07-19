"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Heart, Volume2, VolumeX } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import compliments from "@/data/compliments.json";
import wishes from "@/data/wishes.json";
import Hero from "./Hero";
import Traits from "./Traits";
import Magazine from "./Magazine";
import Letter from "./Letter";
import Stars from "./Stars";
import WishGenerator from "./WishGenerator";
import Footer from "./Footer";

export default function BirthdayApp() {
  const reduceMotion = useReducedMotion();
  const [loading, setLoading] = useState(true);
  const [soundOn, setSoundOn] = useState(false);
  const [confetti, setConfetti] = useState(false);
  const [finalUnlocked, setFinalUnlocked] = useState(false);
  const audioRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 900);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const marker = document.querySelector("[data-confetti]");
    if (!marker || reduceMotion) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setConfetti(true);
          window.setTimeout(() => setConfetti(false), 1800);
          observer.disconnect();
        }
      },
      { threshold: 0.45 },
    );

    observer.observe(marker);
    return () => observer.disconnect();
  }, [reduceMotion]);

  const toggleSound = async () => {
    if (!audioRef.current) {
      const context = new AudioContext();
      const gain = context.createGain();
      gain.gain.value = 0.026;
      gain.connect(context.destination);

      [261.63, 329.63, 392, 493.88].forEach((frequency, index) => {
        const osc = context.createOscillator();
        const toneGain = context.createGain();
        osc.type = "sine";
        osc.frequency.value = frequency;
        toneGain.gain.value = index === 0 ? 0.45 : 0.18;
        osc.connect(toneGain);
        toneGain.connect(gain);
        osc.start();
      });

      audioRef.current = context;
      gainRef.current = gain;
    }

    if (audioRef.current.state === "suspended") await audioRef.current.resume();
    const next = !soundOn;
    setSoundOn(next);
    if (gainRef.current) gainRef.current.gain.setTargetAtTime(next ? 0.026 : 0, audioRef.current.currentTime, 0.25);
  };

  return (
    <>
      <AnimatePresence>
        {loading ? (
          <motion.div
            className="fixed inset-0 z-50 grid place-items-center bg-[#050509]"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55 }}
          >
            <motion.div
              className="loader-orbit"
              animate={reduceMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "linear" }}
            >
              <Heart className="h-6 w-6 fill-[rgba(246,213,139,.5)] text-[#f6d58b]" />
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <button
        className="fixed right-4 top-[calc(env(safe-area-inset-top)+1rem)] z-40 grid h-12 w-12 place-items-center rounded-full border border-white/10 bg-white/[0.08] text-white shadow-2xl backdrop-blur-xl transition active:scale-95"
        type="button"
        onClick={toggleSound}
        aria-label={soundOn ? "Turn sound off" : "Turn sound on"}
      >
        {soundOn ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
      </button>

      {confetti ? <ElegantConfetti /> : null}

      <main className={`app-scroll ${finalUnlocked ? "app-scroll-final-unlocked" : ""}`}>
        <Hero name={siteConfig.name} />
        <Traits />
        <Magazine name={siteConfig.name} />
        <Letter name={siteConfig.name} signature={siteConfig.signature} text={siteConfig.letter} />
        <Stars compliments={compliments} />
        <WishGenerator wishes={wishes} />
        <Footer onUnlockScroll={() => setFinalUnlocked(true)} />
      </main>
    </>
  );
}

function ElegantConfetti() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const pieces = Array.from({ length: 72 }, (_, index) => ({
      x: window.innerWidth * (0.15 + Math.random() * 0.7),
      y: window.innerHeight * (0.2 + Math.random() * 0.15),
      r: 3 + Math.random() * 5,
      vx: -1.2 + Math.random() * 2.4,
      vy: 1 + Math.random() * 3,
      spin: Math.random() * Math.PI,
      color: ["#f6d58b", "#f3b7cc", "#92d7ff", "#ffffff"][index % 4],
    }));

    let frame = 0;
    let raf = 0;
    const draw = () => {
      frame += 1;
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      pieces.forEach((piece) => {
        piece.x += piece.vx;
        piece.y += piece.vy;
        piece.vy += 0.035;
        piece.spin += 0.08;
        context.save();
        context.translate(piece.x, piece.y);
        context.rotate(piece.spin);
        context.globalAlpha = Math.max(0, 1 - frame / 110);
        context.fillStyle = piece.color;
        context.fillRect(-piece.r, -piece.r / 2, piece.r * 2.2, piece.r);
        context.restore();
      });
      if (frame < 110) raf = requestAnimationFrame(draw);
    };

    window.addEventListener("resize", resize, { passive: true });
    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-50" aria-hidden="true" />;
}
