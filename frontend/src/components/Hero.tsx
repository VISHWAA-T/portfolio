import { Download } from "lucide-react";
import { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioData } from "../data/portfolio";

gsap.registerPlugin(ScrollTrigger);

const RIM: [number, number][] = [
  [0, 0],
  [62, 0],
  [100, 0],
  [100, 100],
  [34, 100],
];

const SHARD_VECTORS: [number, number, number][] = [
  [-55, -10, -14],
  [-12, -80, 18],
  [60, -20, 16],
  [20, 65, -20],
  [5, 60, -10],
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const { hero, highlights, about } = portfolioData;
  const [roleLeft, roleRight] = hero.roleLine.split(" / ");

  const shards = useMemo(() => {
    const c: [number, number] = [68, 44];
    return RIM.map((a, i) => {
      const b = RIM[(i + 1) % RIM.length];
      const poly = [c, a, b].map((q) => `${q[0]}% ${q[1]}%`).join(",");
      const originX = (a[0] + b[0] + c[0]) / 3;
      const originY = (a[1] + b[1] + c[1]) / 3;
      const [x, y, r] = SHARD_VECTORS[i];
      return { poly, polyRaw: poly.replace(/%/g, ""), origin: `${originX}% ${originY}%`, x, y, r };
    });
  }, []);

  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calm || !sectionRef.current || !panelRef.current) return undefined;
    const wide = window.matchMedia("(min-width: 701px)").matches;

    const ctx = gsap.context(() => {
      gsap.from(".hero-panel", { opacity: 0, scale: 1.06, duration: 1.0 });

      if (wide) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: () =>
              `+=${Math.round(
                (sectionRef.current?.offsetHeight ?? window.innerHeight) * 0.8
              )}`,
            scrub: 1,
          },
        });

        tl.to(".hero-base", { opacity: 0, duration: 0.02 }, 0)
          .to(".shard", { opacity: 1, duration: 0.02 }, 0)
          .to(".crack", { opacity: 1, duration: 0.08 }, 0.02)
          .to(".hero-edge", { opacity: 0, duration: 0.08 }, 0.02);

        gsap.utils.toArray<HTMLElement>(".shard").forEach((el, i) => {
          const { x, y, r } = shards[i];
          tl.to(
            el,
            {
              xPercent: x,
              yPercent: y,
              z: (i % 3) * 50,
              rotation: r,
              rotationY: r,
              rotationX: -r / 2,
              opacity: 0,
              transformPerspective: 1200,
              ease: "power1.in",
              duration: 0.9,
            },
            0.08
          );
        });

        tl.to(".hero-copy", { opacity: 0, filter: "blur(14px)", y: -80, duration: 0.3 }, 0)
          .to(".crack", { opacity: 0, duration: 0.25 }, 0.3)
          .to(".hero-panel", { opacity: 0, duration: 0.12 }, 0.82);
      } else {
        gsap.to(".hero-panel", {
          opacity: 0.2,
          y: -40,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: () =>
              `+=${Math.round(
                (sectionRef.current?.offsetHeight ?? window.innerHeight) * 0.8
              )}`,
            scrub: true,
          },
        });
      }
    }, sectionRef);

    const onMouseMove = (e: MouseEvent) => {
      if (!panelRef.current) return;
      gsap.to(".hero-base img, .shard img", {
        x: (e.clientX / window.innerWidth - 0.5) * -18,
        y: (e.clientY / window.innerHeight - 0.5) * -10,
        duration: 0.8,
        overwrite: "auto",
      });
      gsap.to(panelRef.current, {
        rotationY: (e.clientX / window.innerWidth - 0.5) * 12,
        rotationX: (0.5 - e.clientY / window.innerHeight) * 8,
        transformPerspective: 1200,
        duration: 0.8,
        overwrite: "auto",
      });
    };

    if (wide) window.addEventListener("mousemove", onMouseMove, { passive: true });
    return () => {
      if (wide) window.removeEventListener("mousemove", onMouseMove);
      ctx.revert();
    };
  }, [shards]);

  return (
    <>
      <section
        id="hero"
        ref={sectionRef}
        className="relative h-[680px] overflow-hidden px-4 pt-[88px] pb-10 sm:h-[760px] sm:px-8 sm:pt-[104px] md:h-[100svh] md:min-h-[600px] md:px-12 md:pt-[104px] md:pb-[62px]"
      >
        <div ref={panelRef} className="hero-panel mx-auto max-w-[1560px]">
          <div className="hero-edge" />
          <div className="hero-art-glow" />
          <div className="hero-smoke" aria-hidden="true" />
          <div className="hero-base">
            <img
              src="/images/vishwaa-no-background.png"
              alt={about.portrait.alt}
            />
          </div>
          <div className="absolute inset-0">
            {shards.map((s, idx) => (
              <div
                key={idx}
                className="shard opacity-0"
                style={{ clipPath: `polygon(${s.poly})`, transformOrigin: s.origin }}
              >
                <img
                  src="/images/vishwaa-no-background.png"
                  alt=""
                />
                <svg className="crack" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                  <polygon points={s.polyRaw} />
                </svg>
              </div>
            ))}
          </div>
          <div
            className="pointer-events-none absolute inset-0 z-[5] rounded-[24px] bg-gradient-to-t from-[#070206]/95 via-[#070206]/70 to-transparent sm:bg-gradient-to-r sm:from-[#070206]/85 sm:via-[#070206]/30 sm:to-transparent"
            aria-hidden="true"
          />

          <div className="hero-copy absolute top-1/2 left-[7%] z-10 max-w-[min(44rem,88%)] -translate-y-1/2 md:top-[47%] md:max-w-[53%]">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#ff4060] md:text-sm">
              {hero.eyebrow}
            </p>
            <h1 className="mt-2 text-4xl leading-[0.9] font-semibold uppercase tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl xl:text-[7rem]">
              {hero.heading}
            </h1>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white sm:text-base">
              <span>{roleLeft}</span>
              <span className="text-[#ff4060]">/</span>
              <span>{roleRight}</span>
            </div>
            <p className="mt-3 max-w-xl text-xs leading-relaxed text-[#b3a7ad] sm:text-sm md:text-lg">
              {hero.supportingCopy}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                href={hero.primaryCta.href}
                className="btn glass-red inline-flex items-center justify-center rounded-full px-6 py-3 text-xs font-bold uppercase tracking-wider text-white sm:text-sm"
              >
                {hero.primaryCta.label}
              </a>
              <a
                href={hero.secondaryCta.href}
                className="btn glass glass-hover inline-flex items-center justify-center rounded-full px-6 py-3 text-xs font-bold uppercase tracking-wider text-gray-200 hover:text-white sm:text-sm"
              >
                {hero.secondaryCta.label}
              </a>
            </div>

            <div className="mt-4">
              <a
                href={hero.resume.href}
                download={hero.resume.fileName}
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-gray-300 underline decoration-[#ff4060]/70 underline-offset-4 transition hover:text-white hover:decoration-[#ff4060]"
              >
                <Download size={14} aria-hidden="true" />
                {hero.resume.label}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Empty scroll gap after the glass break */}
      <div aria-hidden="true" className="h-[46svh]" />

      {/* Three-Column Highlights Strip with Replayable Counters */}
      <section className="px-4 py-16 sm:px-8 md:px-12">
        <div className="glass mx-auto grid max-w-7xl grid-cols-1 gap-8 rounded-3xl border-2 border-white/10 px-8 py-12 text-center sm:grid-cols-3">
          {highlights.map((item, idx) => (
            <div
              key={item.label}
              className={`px-6 py-10 sm:px-8 sm:py-12 ${idx < 2 ? "border-r border-white/10" : ""}`}
            >
              <b
                data-n={item.value}
                className="highlight-value block text-white"
              >
                {item.value}
              </b>
              <span className="highlight-label mt-4 block text-gray-300">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
