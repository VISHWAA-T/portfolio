import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioData } from "../data/portfolio";

gsap.registerPlugin(ScrollTrigger);

export default function Leadership() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const lineRef = useRef<HTMLDivElement | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const { leadership } = portfolioData;

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = () => setPrefersReducedMotion(mediaQuery.matches);
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current || !lineRef.current) return undefined;

    const cards = gsap.utils.toArray<HTMLElement>(".leadership-card");
    const dots = gsap.utils.toArray<HTMLElement>(".leadership-dot");

    // Animate line filling with red
    gsap.fromTo(
      lineRef.current,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top center",
          end: "bottom center",
          scrub: 1,
        },
      }
    );

    // Animate cards and dots
    cards.forEach((card, i) => {
      const dot = dots[i];
      const isLeft = i % 2 === 0;

      gsap.fromTo(
        card,
        { opacity: 0, x: isLeft ? -50 : 50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
          },
        }
      );

      // Red light sweep around border on scroll into view
      const sweepOverlay = card.querySelector(".leadership-sweep") as HTMLElement;
      if (sweepOverlay) {
        gsap.fromTo(
          sweepOverlay,
          { opacity: 0.8 },
          {
            opacity: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
            },
          }
        );
      }

      if (dot) {
        gsap.fromTo(
          dot,
          { scale: 0, backgroundColor: "#888" },
          {
            scale: 1,
            backgroundColor: "#e0103a",
            duration: 0.4,
            ease: "back.out(1.7)",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
            },
          }
        );
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, [prefersReducedMotion, sectionRef, lineRef]);

  return (
    <section
      id="leadership"
      ref={sectionRef}
      className="relative w-full border-t border-white/5 px-6 pt-32 pb-24 text-gray-100 md:px-12 md:pt-36 md:pb-28 lg:px-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center text-center">
          <span className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#a31515] md:text-base">
            {leadership.eyebrow}
          </span>
          <h2 className="blur-heading text-5xl font-semibold uppercase tracking-tight text-white sm:text-6xl md:text-8xl">
            {leadership.heading}
          </h2>
          <div className="mt-3 h-1.5 w-20 rounded-full bg-[#a31515]" />
        </div>

        <div className="mt-16 relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-white/10 lg:left-1/2 lg:-translate-x-1/2">
            <div
              ref={lineRef}
              className="h-full w-full origin-top bg-[#e0103a]"
            />
          </div>

          {/* Timeline Cards */}
          <div className="space-y-12">
            {leadership.items.map((item, index) => {
              const isLeft = index % 2 === 0;
              return (
                <div
                  key={`${item.role}-${index}`}
                  className="relative grid grid-cols-1 lg:grid-cols-[5fr_2fr_5fr] lg:items-start"
                >
                  {/* Desktop: Left Card */}
                  <div className="hidden lg:block">
                    {isLeft && (
                      <div className={`leadership-card group relative rounded-2xl p-[1px] transition-all duration-300 ${prefersReducedMotion ? '' : 'hover:-translate-y-1'}`}>
                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#e0103a] via-[#e0103a]/20 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-300" />
                        <div className="absolute inset-0 rounded-2xl shadow-[0_0_20px_rgba(225,16,58,0.3)] group-hover:shadow-[0_0_30px_rgba(225,16,58,0.5)] transition-shadow duration-300" />
                        {!prefersReducedMotion && <div className="leadership-sweep absolute inset-0 rounded-2xl bg-gradient-to-tr from-[#e0103a] via-transparent to-transparent" />}
                        <div className="relative glass rounded-2xl p-6">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-400">
                              {item.date}
                            </span>
                            {item.isPresent && (
                              <span className="rounded-full bg-[#e0103a] px-2 py-0.5 text-xs font-bold uppercase text-white">
                                Present
                              </span>
                            )}
                          </div>
                          <h3 className="mt-2 text-lg font-bold text-white">
                            {item.role}
                          </h3>
                          <p className="mt-1 text-sm font-semibold text-[#e0103a]">
                            {item.organization}
                          </p>
                          <p className="mt-2 text-sm leading-relaxed text-gray-300">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Dot */}
                  <div className="absolute left-8 top-6 -translate-x-1/2 z-10 lg:static lg:flex lg:justify-center lg:translate-x-0">
                    <div className="leadership-dot h-4 w-4 rounded-full bg-[#888] shadow-[0_0_12px_rgba(225,16,58,0.5)]" />
                  </div>

                  {/* Desktop: Right Card */}
                  <div className="hidden lg:block">
                    {!isLeft && (
                      <div className={`leadership-card group relative rounded-2xl p-[1px] transition-all duration-300 ${prefersReducedMotion ? '' : 'hover:-translate-y-1'}`}>
                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-l from-[#e0103a] via-[#e0103a]/20 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-300" />
                        <div className="absolute inset-0 rounded-2xl shadow-[0_0_20px_rgba(225,16,58,0.3)] group-hover:shadow-[0_0_30px_rgba(225,16,58,0.5)] transition-shadow duration-300" />
                        {!prefersReducedMotion && <div className="leadership-sweep absolute inset-0 rounded-2xl bg-gradient-to-tl from-[#e0103a] via-transparent to-transparent" />}
                        <div className="relative glass rounded-2xl p-6">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-400">
                              {item.date}
                            </span>
                            {item.isPresent && (
                              <span className="rounded-full bg-[#e0103a] px-2 py-0.5 text-xs font-bold uppercase text-white">
                                Present
                              </span>
                            )}
                          </div>
                          <h3 className="mt-2 text-lg font-bold text-white">
                            {item.role}
                          </h3>
                          <p className="mt-1 text-sm font-semibold text-[#e0103a]">
                            {item.organization}
                          </p>
                          <p className="mt-2 text-sm leading-relaxed text-gray-300">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Mobile: All cards on right of line */}
                  <div className="ml-16 w-full lg:hidden">
                    <div className={`leadership-card group relative rounded-2xl p-[1px] transition-all duration-300 ${prefersReducedMotion ? '' : 'hover:-translate-y-1'}`}>
                      <div className="absolute inset-0 rounded-2xl bg-gradient-to-l from-[#e0103a] via-[#e0103a]/20 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="absolute inset-0 rounded-2xl shadow-[0_0_20px_rgba(225,16,58,0.3)] group-hover:shadow-[0_0_30px_rgba(225,16,58,0.5)] transition-shadow duration-300" />
                      {!prefersReducedMotion && <div className="leadership-sweep absolute inset-0 rounded-2xl bg-gradient-to-tl from-[#e0103a] via-transparent to-transparent" />}
                      <div className="relative glass rounded-2xl p-5">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-400">
                            {item.date}
                          </span>
                          {item.isPresent && (
                            <span className="rounded-full bg-[#e0103a] px-2 py-0.5 text-xs font-bold uppercase text-white">
                              Present
                            </span>
                          )}
                        </div>
                        <h3 className="mt-2 text-base font-bold text-white">
                          {item.role}
                        </h3>
                        <p className="mt-1 text-sm font-semibold text-[#e0103a]">
                          {item.organization}
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-gray-300">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
