import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { portfolioData } from "../data/portfolio";

const HIGHLIGHT_WORDS = new Set(["FULL-STACK", "APPLICATIONS."]);

export default function OpeningLoader() {
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  const [progress, setProgress] = useState<number>(0);

  useEffect(() => {
    if (!visible) return undefined;

    let raf = 0;
    let hideTimer = 0;
    const start = performance.now();
    const duration = 680;

    const tick = (now: number) => {
      const pct = Math.max(
        0,
        Math.min(100, Math.round(((now - start) / duration) * 100))
      );
      setProgress(pct);
      if (pct < 100) {
        raf = window.requestAnimationFrame(tick);
      } else {
        hideTimer = window.setTimeout(() => setVisible(false), 120);
      }
    };

    raf = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(hideTimer);
    };
  }, [visible]);

  const words = portfolioData.intro.line.split(" ");
  const u = progress / 100;

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="glitch-loader pointer-events-none flex flex-col items-center justify-center p-6 sm:p-10"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
          aria-label={portfolioData.intro.line}
        >
          <div className="glitch-loader__count" aria-hidden="true">
            {String(progress).padStart(2, "0")}
          </div>

          <div className="mx-auto max-w-4xl px-4 text-center">
            <p
              className="text-2xl font-semibold uppercase tracking-tight sm:text-4xl md:text-5xl"
              style={{ filter: `blur(${((1 - u) * 5).toFixed(2)}px)` }}
            >
              {words.map((word, idx) => {
                const startAt = idx / words.length;
                const opacity = Math.max(0.08, Math.min(1, (u - startAt * 0.65) * 2.8));
                const isRed = HIGHLIGHT_WORDS.has(word);
                return (
                  <span
                    key={`${word}-${idx}`}
                    className={`mr-3 inline-block ${isRed ? "text-[#d81e2f]" : "text-white"}`}
                    style={{ opacity }}
                  >
                    {word}
                  </span>
                );
              })}
            </p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
