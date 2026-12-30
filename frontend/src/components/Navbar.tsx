import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { portfolioData } from "../data/portfolio";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      const marker = 150;
      let current = "";
      portfolioData.nav.forEach((item) => {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= marker) {
          current = item.id;
        }
      });
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 sm:px-6">
      <div className="glass-bar mx-auto mt-3 flex h-14 w-full max-w-[1280px] items-center justify-between gap-4 rounded-2xl border border-white/15 bg-[#09090d]/85 px-5 shadow-[0_12px_40px_-24px_rgba(216,30,47,0.5)] backdrop-blur-xl md:px-6">
        <a
          href="#hero"
          className="flex items-center text-2xl font-black uppercase tracking-tight text-white"
          aria-label="Vishwaa T, top of page"
        >
          <span className="text-red-600 drop-shadow-[0_0_10px_rgba(220,38,38,0.8)]">
            {portfolioData.brand.firstLetter}
          </span>
          <span>{portfolioData.brand.rest}</span>
        </a>

        <nav className="hidden items-center gap-4 md:flex lg:gap-7" aria-label="Primary navigation">
          {portfolioData.nav.map((item) => {
            const isActive = active === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? "page" : undefined}
                className={`group relative text-sm font-bold uppercase tracking-[0.15em] transition-colors ${
                  isActive ? "text-white" : "text-gray-400 hover:text-white"
                }`}
              >
                {item.label}
                <span
                  className={`absolute -bottom-2 left-0 h-[2px] bg-red-600 shadow-[0_0_8px_rgba(220,38,38,0.8)] transition-all duration-300 ease-out ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="glass-red hidden shrink-0 whitespace-nowrap rounded-full px-5 py-2 text-xs font-bold uppercase tracking-wider text-white sm:inline-block"
          >
            Let&apos;s Talk
          </a>

          <button
            type="button"
            className="glass-chip inline-flex h-10 w-10 items-center justify-center rounded-full text-white md:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((prev) => !prev)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="border-t border-white/10 bg-[#060608]/95 px-6 py-6 backdrop-blur-xl md:hidden"
          >
            <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
              {portfolioData.nav.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-3 text-sm font-bold uppercase tracking-widest text-gray-200 transition hover:bg-white/5 hover:text-white"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="glass-red mt-3 inline-block rounded-full px-5 py-3 text-center text-xs font-bold uppercase tracking-wider text-white"
              >
                Let&apos;s Talk
              </a>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
