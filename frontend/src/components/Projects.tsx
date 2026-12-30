import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { portfolioData } from "../data/portfolio";

gsap.registerPlugin(ScrollTrigger);

const RING_CARDS = [
  { title: "CityFix", category: "AI-Enabled MERN App", tip: "Public Infrastructure Issue Reporting and Resolution System with AI integration.", bars: [62, 48, 86, 70, 95, 58] },
  { title: "Smart Water Distribution", category: "AI & IoT System", tip: "Intelligent Leak Detection and Real-Time Alerts for water infrastructure.", bars: [58, 72, 65, 88, 54, 76] },
  { title: "Airline Reservation System", category: "Full-Stack Web App", tip: "MERN app with flight search, seat availability, and booking-detail management.", bars: [45, 78, 60, 92, 65, 84] },
  { title: "Fortress Bank Loan Management", category: "Java Full-Stack App", tip: "Spring Boot + PostgreSQL system for loan applications and tracking.", bars: [68, 55, 82, 74, 90, 62] },
  { title: "Institute Performance Dashboard", category: "Data Analytics", tip: "Power BI dashboard for visualizing institute performance metrics.", bars: [75, 88, 52, 69, 84, 77] },
];

export default function Projects() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const [tip, setTip] = useState<{ text: string; x: number; y: number; show: boolean }>({
    text: "",
    x: 0,
    y: 0,
    show: false,
  });
  const { projectsSection } = portfolioData;

  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calm || !sectionRef.current || !gridRef.current) return undefined;

    const mm = gsap.matchMedia();
    mm.add(
      { big: "(min-width: 701px)", small: "(max-width: 700px)" },
      (context) => {
        const cards = gsap.utils.toArray<HTMLElement>(".ring-card");
        const grid = gridRef.current;
        if (!grid || !cards.length) return undefined;

        if (context.conditions?.small) {
          cards.forEach((el) =>
            gsap.from(el, {
              opacity: 0,
              y: 50,
              scrollTrigger: { trigger: el, start: "top 90%", scrub: 1 },
            })
          );
          return undefined;
        }

        const N = cards.length;
        const clampEase = (v: number) => {
          const c = gsap.utils.clamp(0, 1, v);
          return c * c * (3 - 2 * c);
        };

        const render = (p: number) => {
          cards.forEach((el, i) => {
            const start = 0.58 + i * 0.032;
            const t = Math.min(p, start);
            const a = (i / N) * Math.PI * 2 + t * Math.PI * 3;
            const near = clampEase(p / 0.28);
            const k = 1 - clampEase((p - start) / 0.12);
            const ox = el.offsetLeft + el.offsetWidth / 2 - grid.offsetWidth / 2;
            const oy = el.offsetTop + el.offsetHeight / 2 - grid.offsetHeight / 2;
            const rx = Math.sin(a) * window.innerWidth * 0.34;
            const ry = (i - N / 2) * 55 + (0.5 - t) * 420;
            const rz = Math.cos(a) * 420 - 420 + 180 - (1 - near) * 6000;
            const turn = gsap.utils.wrap(-180, 180, (a * 180) / Math.PI);
            gsap.set(el, {
              x: (rx - ox) * k,
              y: (ry - oy) * k,
              z: rz * k,
              rotationY: turn * k,
              scale: 1 + 0.5 * k,
              zIndex: Math.round(1000 + (rz * k) / 10),
              autoAlpha: clampEase(p / 0.08),
            });
          });
        };

        const state = { p: 0 };
        const st = gsap.to(state, {
          p: 1,
          ease: "none",
          onUpdate: () => render(state.p),
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=450%",
            pin: true,
            scrub: 1,
            anticipatePin: 1,
          },
        });
        render(0);

        return () => {
          st.scrollTrigger?.kill();
          st.kill();
          gsap.set(cards, { clearProps: "all" });
        };
      }
    );

    const hideTip = () => setTip((prev) => ({ ...prev, show: false }));
    window.addEventListener("scroll", hideTip, { passive: true });
    return () => {
      window.removeEventListener("scroll", hideTip);
      mm.revert();
    };
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-x-clip border-t border-white/5 px-4 pt-20 pb-16 text-gray-100 md:px-10"
    >
      <div className="flex flex-col items-center text-center">
        <span className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#e0103a]">
          {projectsSection.eyebrow}
        </span>
        <h2 className="blur-heading text-5xl font-semibold uppercase tracking-tight text-white md:text-7xl">
          {projectsSection.heading}
        </h2>
        <div className="mt-3 h-1.5 w-16 rounded-full bg-[#e0103a]" />
      </div>

      {/* 3D Ring-to-Grid Cards */}
      <div ref={gridRef} className="ring-grid mt-10">
        {RING_CARDS.map((card, i) => (
          <div
            key={card.title}
            className="ring-card"
            onMouseMove={(e) =>
              setTip({
                text: card.tip,
                x: Math.min(e.clientX + 16, window.innerWidth - 260),
                y: e.clientY + 16,
                show: true,
              })
            }
            onMouseLeave={() => setTip((prev) => ({ ...prev, show: false }))}
          >
            <div className="ring-face">
              <small>{card.category}</small>
              <div className="ring-bars" aria-hidden="true">
                {card.bars.map((h, bi) => (
                  <u key={bi} style={{ height: `${h}%` }} />
                ))}
              </div>
              <b className="text-sm font-semibold text-white sm:text-base">{card.title}</b>
            </div>
            <div className="ring-face ring-back">
              <em>{String(i + 1).padStart(2, "0")}</em>
              <b className="text-xs font-semibold text-white">{card.title}</b>
            </div>
          </div>
        ))}
      </div>

      {/* Verified Project Summaries + GitHub Profile Link */}
      <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-4 md:grid-cols-2">
        {projectsSection.items.map((project) => (
          <article key={project.id} className="glass glass-grid-card rounded-2xl p-5">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ff5a75]">
              {project.category}
            </span>
            <h3 className="mt-1 text-lg font-semibold text-white">{project.title}</h3>
            <p className="mt-2 text-xs leading-relaxed text-gray-300 sm:text-sm">
              {project.description}
            </p>
            <p className="mt-3 text-xs font-semibold text-gray-400">
              {project.stack.join(" · ")}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-8 flex justify-center">
        <a
          href={projectsSection.githubProfileCta.href}
          target="_blank"
          rel="noreferrer noopener"
          className="btn glass glass-hover inline-flex items-center gap-2 rounded-full px-7 py-3 text-xs font-bold uppercase tracking-wider text-white"
        >
          {projectsSection.githubProfileCta.label}
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>

      {/* Floating Tooltip */}
      <div
        className="glass pointer-events-none fixed z-50 max-w-[240px] rounded-2xl px-4 py-3 text-xs text-gray-200 transition-opacity duration-150"
        style={{
          left: `${tip.x}px`,
          top: `${tip.y}px`,
          opacity: tip.show ? 1 : 0,
        }}
        aria-hidden="true"
      >
        {tip.text}
      </div>
    </section>
  );
}
