import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ParticleField from "./components/ParticleField";
import AmbientBackground from "./components/AmbientBackground";
import OpeningLoader from "./components/OpeningLoader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import About from "./components/About";
import Leadership from "./components/Leadership";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calm) return undefined;

    // Swinging hanging photo frame driven by native scroll velocity
    const swing = gsap.quickTo("#frame", "rotation", { duration: 0.8, ease: "power2" });
    let lastY = window.scrollY;
    let swingTimer: number | undefined;
    const onScroll = () => {
      const delta = window.scrollY - lastY;
      lastY = window.scrollY;
      swing(gsap.utils.clamp(-8, 8, delta * 0.5));
      window.clearTimeout(swingTimer);
      swingTimer = window.setTimeout(() => swing(0), 150);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    // Smooth anchor navigation, matching the reference portfolio
    const onAnchorClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement | null)?.closest?.('a[href^="#"]');
      const href = link?.getAttribute("href");
      if (!href || href === "#") return;
      const destination = document.getElementById(href.slice(1));
      if (!destination) return;
      e.preventDefault();
      destination.scrollIntoView({ behavior: "smooth", block: "start" });
      if (window.location.hash !== href) {
        window.history.pushState(null, "", href);
      }
    };
    document.addEventListener("click", onAnchorClick);

    const ctx = gsap.context(() => {
      // Blur-to-sharp section headings
      gsap.utils.toArray<HTMLElement>(".blur-heading").forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          filter: "blur(16px)",
          scrollTrigger: { trigger: el, start: "top 95%", end: "top 58%", scrub: true },
        });
      });

      // Rise elements
      gsap.utils.toArray<HTMLElement>(".rise-item").forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 45,
          duration: 0.65,
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        });
      });

      // Replayable counters
      gsap.utils.toArray<HTMLElement>("[data-n]").forEach((el, i) => {
        const raw = el.dataset.n || "0";
        const suffix = raw.replace(/[0-9.]/g, "") || "";
        const rawNum = raw.replace(/[^0-9.]/g, "") || "0";
        const target = parseFloat(rawNum);
        const isDecimal = rawNum.includes(".");
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.4,
          delay: i * 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            toggleActions: "restart none none reset",
          },
          onUpdate: () => {
            el.textContent = isDecimal
              ? obj.val.toFixed(2) + suffix
              : String(Math.round(obj.val)) + suffix;
          },
        });
      });
    });

    // Spark burst on .btn click
    const onDocClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest(".btn");
      if (!target) return;
      for (let i = 0; i < 16; i += 1) {
        const s = document.createElement("i");
        s.className = "spark";
        document.body.append(s);
        const a = gsap.utils.random(0, 360);
        const rad = (a * Math.PI) / 180;
        const d = gsap.utils.random(60, 210);
        gsap.set(s, {
          left: e.clientX,
          top: e.clientY,
          width: gsap.utils.random(20, 75),
          rotation: a,
        });
        gsap.to(s, {
          x: Math.cos(rad) * d,
          y: Math.sin(rad) * d,
          opacity: 0,
          duration: gsap.utils.random(0.4, 0.85),
          ease: "power3.out",
          onComplete: () => s.remove(),
        });
      }
    };
    document.addEventListener("click", onDocClick);

    return () => {
      document.removeEventListener("click", onDocClick);
      document.removeEventListener("click", onAnchorClick);
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(swingTimer);
      ctx.revert();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <OpeningLoader />
      <ParticleField />
      <AmbientBackground />

      <a
        href="#hero"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[#d81e2f] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:uppercase focus:tracking-wider focus:text-white"
      >
        Skip to content
      </a>

      <Navbar />

      <main className="relative z-10">
        <Hero />
        <Projects />
        <About />
        <Leadership />
        <Skills />
        <Contact />
      </main>

      <Footer />
    </MotionConfig>
  );
}
