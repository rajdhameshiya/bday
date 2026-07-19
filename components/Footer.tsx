"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

const HOLD_MS = 3000;

const firstMessage =
  "There was never a prize hidden behind this heart.\n\nJust something I wanted you to know.";

const secondMessage =
  "I hope life is always kind to you.\n\nI hope your dreams scare you just enough to make you chase them.\n\nI hope your smile never forgets how beautiful it is.\n\nAnd I hope you always remember how wonderfully rare you are.";

type Stage = "ready" | "holding" | "released" | "complete";

type FooterProps = {
  onUnlockScroll?: () => void;
};

export default function Footer({ onUnlockScroll }: FooterProps) {
  const reduceMotion = useReducedMotion();
  const [stage, setStage] = useState<Stage>("ready");
  const [progress, setProgress] = useState(0);
  const [typed, setTyped] = useState("");
  const [showBirthday, setShowBirthday] = useState(false);
  const [showSecretButton, setShowSecretButton] = useState(false);
  const [showSecret, setShowSecret] = useState(false);
  const [answered, setAnswered] = useState(false);
  const rafRef = useRef(0);
  const startRef = useRef(0);
  const vibrateRef = useRef(0);
  const completedRef = useRef(false);

  const helperText = useMemo(() => {
    if (stage === "released") return "Aww... almost ❤️";
    if (stage !== "holding") return "Press & Hold ❤️";
    if (progress > 0.88) return "✨";
    if (progress > 0.48) return "Don't let go...";
    return "Almost there...";
  }, [progress, stage]);

  useEffect(() => {
    if (stage !== "complete") return;
    let cancelled = false;
    const timeouts: number[] = [];

    const typeText = (text: string, setter: (value: string) => void, done?: () => void) => {
      if (reduceMotion) {
        setter(text);
        done?.();
        return;
      }

      let index = 0;
      const tick = () => {
        if (cancelled) return;
        index += text[index] === "\n" ? 2 : 1;
        setter(text.slice(0, index));
        if (index < text.length) {
          timeouts.push(window.setTimeout(tick, 24));
        } else {
          done?.();
        }
      };
      tick();
    };

    timeouts.push(
      window.setTimeout(() => {
        typeText(firstMessage, setTyped, () => {
          timeouts.push(
            window.setTimeout(() => {
              setTyped((current) => `${current}\n\n`);
              typeText(secondMessage, (value) => setTyped(`${firstMessage}\n\n${value}`), () => {
                timeouts.push(
                  window.setTimeout(() => {
                    setShowBirthday(true);
                    timeouts.push(window.setTimeout(() => setShowSecretButton(true), 2000));
                  }, 700),
                );
              });
            }, 800),
          );
        });
      }, 600),
    );

    return () => {
      cancelled = true;
      timeouts.forEach(window.clearTimeout);
    };
  }, [reduceMotion, stage]);

  const clearHold = () => {
    window.cancelAnimationFrame(rafRef.current);
    window.clearInterval(vibrateRef.current);
  };

  const finishHold = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    clearHold();
    setProgress(1);
    setStage("complete");
    onUnlockScroll?.();
    navigator.vibrate?.([18, 30, 24]);
  };

  const startHold = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (stage === "complete") return;
    event.currentTarget.setPointerCapture(event.pointerId);
    clearHold();
    completedRef.current = false;
    startRef.current = performance.now();
    setStage("holding");
    setProgress(0);

    navigator.vibrate?.(8);
    vibrateRef.current = window.setInterval(() => navigator.vibrate?.(6), 520);

    const tick = (now: number) => {
      const next = Math.min(1, (now - startRef.current) / HOLD_MS);
      setProgress(next);
      if (next >= 1) {
        finishHold();
        return;
      }
      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);
  };

  const releaseHold = () => {
    if (stage !== "holding" || completedRef.current) return;
    clearHold();
    setStage("released");
    setProgress(0);
    window.setTimeout(() => setStage("ready"), 1100);
  };

  const isUnlocked = stage === "complete";

  return (
    <section
      className={`section-screen final-section ${stage === "complete" ? "final-section-complete" : ""} ${isUnlocked ? "final-section-unlocked" : ""}`}
    >
      <FinalParticles active={stage === "holding"} burst={stage === "complete"} />

      <div className="final-stars" aria-hidden="true" />
      <div className="final-aurora" aria-hidden="true" />

      <div
        className={`final-content relative z-10 mx-auto flex w-full max-w-md flex-col items-center px-5 text-center ${stage === "complete" ? "final-content-complete" : "justify-center"} ${isUnlocked ? "final-content-unlocked" : ""}`}
      >
        <AnimatePresence mode="wait">
          {stage !== "complete" ? (
            <motion.div
              key="hold"
              className="w-full"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.45 }}
            >
              <p className="eyebrow">one last thing...</p>
              <button
                className={`hold-heart mt-8 ${stage === "holding" ? "hold-heart-active" : ""}`}
                type="button"
                onPointerDown={startHold}
                onPointerUp={releaseHold}
                onPointerCancel={releaseHold}
                onPointerLeave={releaseHold}
                aria-label="Press and hold the heart for three seconds"
              >
                <span className="heart-fill" style={{ transform: `translateY(${100 - progress * 100}%)` }} />
                <span className="heart-glyph" aria-hidden="true">♥</span>
                <span className="heart-shine" aria-hidden="true" />
              </button>
              <motion.p
                key={helperText}
                className="mt-7 min-h-7 text-lg font-semibold text-white/86"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
              >
                {helperText}
              </motion.p>
            </motion.div>
          ) : (
            <motion.div
              key="message"
              className="final-message-panel w-full"
              initial={{ opacity: 0, y: 18, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7 }}
            >
              <Sparkles className="mx-auto mb-4 h-6 w-6 text-[#f6d58b]" />
              <p className="final-typewriter whitespace-pre-line text-left text-white/82">
                {typed}
                {!showBirthday ? <span className="final-caret" /> : null}
              </p>
              <AnimatePresence>
                {showBirthday ? (
                  <motion.p
                    className="mt-5 text-center text-2xl font-semibold text-white"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    Happy Birthday ❤️
                  </motion.p>
                ) : null}
              </AnimatePresence>

              <AnimatePresence>
                {showSecretButton && !showSecret ? (
                  <motion.button
                    className="secret-button mt-5"
                    type="button"
                    onClick={() => setShowSecret(true)}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                  >
                    Can I tell you one secret?
                  </motion.button>
                ) : null}
              </AnimatePresence>

              <AnimatePresence>
                {showSecret ? (
                  <motion.div
                    className="mt-5"
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                  >
                    <p className="text-base leading-6 text-white/86">I may have built this just to make you smile.</p>
                    {!answered ? (
                      <div className="final-answer-grid mt-4 grid gap-2.5">
                        {["😊 You did", "❤️ You definitely did"].map((label) => (
                          <motion.button
                            key={label}
                            className="answer-button"
                            type="button"
                            whileTap={{ scale: 0.97 }}
                            onClick={() => setAnswered(true)}
                          >
                            {label}
                          </motion.button>
                        ))}
                      </div>
                    ) : (
                      <motion.p
                        className="mt-4 rounded-3xl border border-white/12 bg-white/[0.08] p-3 text-base font-semibold text-white shadow-2xl backdrop-blur-2xl"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        Best birthday gift received. ❤️
                      </motion.p>
                    )}
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function FinalParticles({ active, burst }: { active: boolean; burst: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      max: number;
      size: number;
      spin: number;
      shape: string;
      color: string;
    }> = [];

    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const addParticle = (burstMode: boolean) => {
      const shapes = ["♥", "✦", "✧", "✶", "❋"];
      const colors = ["#f3b7cc", "#f6d58b", "#ffffff", "#ffc8dd", "#92d7ff"];
      const angle = burstMode ? Math.random() * Math.PI * 2 : -Math.PI / 2 + (Math.random() - 0.5) * 0.9;
      const speed = burstMode ? 1.8 + Math.random() * 4.2 : 0.7 + Math.random() * 1.1;
      particles.push({
        x: window.innerWidth / 2 + (Math.random() - 0.5) * (burstMode ? 90 : 46),
        y: window.innerHeight * 0.48 + (Math.random() - 0.5) * 60,
        vx: Math.cos(angle) * speed + (Math.random() - 0.5) * 0.35,
        vy: Math.sin(angle) * speed - (burstMode ? 1.6 : 0.2),
        life: 0,
        max: burstMode ? 120 + Math.random() * 90 : 80 + Math.random() * 55,
        size: burstMode ? 13 + Math.random() * 12 : 8 + Math.random() * 8,
        spin: Math.random() * Math.PI,
        shape: shapes[Math.floor(Math.random() * shapes.length)],
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    };

    let frame = 0;
    let raf = 0;
    let burstFrames = 0;

    const drawStars = () => {
      context.save();
      for (let index = 0; index < 42; index += 1) {
        const x = (Math.sin(index * 43.12) * 10000) % 1;
        const y = (Math.sin(index * 19.91) * 10000) % 1;
        const alpha = 0.22 + Math.sin(frame * 0.018 + index) * 0.09;
        context.fillStyle = `rgba(255,255,255,${alpha})`;
        context.beginPath();
        context.arc(Math.abs(x) * window.innerWidth, Math.abs(y) * window.innerHeight, 0.8 + (index % 3) * 0.45, 0, Math.PI * 2);
        context.fill();
      }
      context.restore();
    };

    const render = () => {
      frame += 1;
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      drawStars();

      if (active && frame % 5 === 0) addParticle(false);
      if (burst && burstFrames < 34) {
        burstFrames += 1;
        for (let i = 0; i < 4; i += 1) addParticle(true);
      }

      for (let index = particles.length - 1; index >= 0; index -= 1) {
        const particle = particles[index];
        particle.life += 1;
        particle.vy += 0.018;
        particle.vx *= 0.994;
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.spin += 0.035;
        const alpha = Math.max(0, 1 - particle.life / particle.max);

        context.save();
        context.translate(particle.x, particle.y);
        context.rotate(particle.spin);
        context.globalAlpha = alpha;
        context.font = `${particle.size}px Georgia, serif`;
        context.textAlign = "center";
        context.textBaseline = "middle";
        context.shadowColor = particle.color;
        context.shadowBlur = 14;
        context.fillStyle = particle.color;
        context.fillText(particle.shape, 0, 0);
        context.restore();

        if (particle.life >= particle.max) particles.splice(index, 1);
      }

      raf = window.requestAnimationFrame(render);
    };

    resize();
    render();
    window.addEventListener("resize", resize, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [active, burst]);

  return <canvas ref={canvasRef} className="final-particle-canvas" aria-hidden="true" />;
}
