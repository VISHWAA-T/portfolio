import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const shardFlights = [
  { x: -88, y: -14, rotation: -22 },
  { x: -35, y: -92, rotation: 20 },
  { x: 25, y: -105, rotation: -30 },
  { x: 94, y: -24, rotation: 16 },
  { x: -12, y: 82, rotation: -14 },
];

export default function ScrollAnimations() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const lenis = new Lenis();
    const unsubscribeScroll = lenis.on("scroll", () => ScrollTrigger.update());
    const tickLenis = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tickLenis);
    gsap.ticker.lagSmoothing(0);

    const setPortraitRotation = gsap.quickTo(".portrait-photo", "rotation", {
      duration: 0.8,
      ease: "power2",
    });
    let portraitMoving = false;
    const unsubscribePortrait = lenis.on("scroll", ({ velocity }) => {
      const rotation = gsap.utils.clamp(-8, 8, velocity * 0.3);
      if (Math.abs(rotation) > 0.05) portraitMoving = true;
      setPortraitRotation(rotation);
    });
    const settlePortrait = () => {
      if (portraitMoving && Math.abs(lenis.velocity) < 0.1) {
        setPortraitRotation(0);
        portraitMoving = false;
      }
    };
    gsap.ticker.add(settlePortrait);

    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      media.add("(min-width: 768px)", () => {
        const heroPanel = document.querySelector<HTMLElement>(".hero-panel");
        const shards = gsap.utils.toArray<HTMLElement>(".hero-shard");

        if (heroPanel && shards.length > 0) {
          gsap.from(heroPanel, {
            opacity: 0,
            duration: 1.2,
            ease: "power2.out",
          });

          const heroTimeline = gsap.timeline({
            scrollTrigger: {
              trigger: "#home",
              start: "top top",
              end: "+=100%",
              pin: heroPanel,
              scrub: 1,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          heroTimeline
            .to(".hero-art-base", { opacity: 0, ease: "none" }, 0)
            .to(
              shards,
              {
                xPercent: (index) => shardFlights[index]?.x ?? 0,
                yPercent: (index) => shardFlights[index]?.y ?? 0,
                rotation: (index) => shardFlights[index]?.rotation ?? 0,
                rotationY: (index) => (shardFlights[index]?.rotation ?? 0) * 2,
                opacity: 0,
                ease: "power1.in",
              },
              0
            )
            .to(
              ".hero-copy",
              { opacity: 0, filter: "blur(14px)", y: -80, ease: "none" },
              0
            );
        }

        const cards = gsap.utils.toArray<HTMLElement>(".project-flight-card");
        if (cards.length > 0) {
          const projectTimeline = gsap.timeline({
            scrollTrigger: {
              trigger: "#projects",
              start: "top top",
              end: "+=170%",
              pin: true,
              scrub: 1,
              anticipatePin: 1,
            },
          });

          cards.forEach((card, index) => {
            const direction = index % 2 === 0 ? -1 : 1;
            const start = index * 1.35;

            projectTimeline
              .fromTo(
                card,
                {
                  x: () => direction * window.innerWidth * 0.45,
                  y: () =>
                    index % 2 === 0
                      ? -window.innerHeight * 0.2
                      : window.innerHeight * 0.2,
                  z: -900,
                  rotationY: direction * 65,
                  opacity: 0,
                },
                {
                  x: () => direction * window.innerWidth * 0.3,
                  y: () =>
                    index % 2 === 0
                      ? -window.innerHeight * 0.12
                      : window.innerHeight * 0.12,
                  z: 120,
                  rotationY: direction * 28,
                  opacity: 1,
                  duration: 0.9,
                  ease: "power2.out",
                },
                start
              )
              .to(
                card,
                {
                  x: 0,
                  y: 0,
                  z: 0,
                  rotationY: 0,
                  duration: 0.8,
                  ease: "power2.out",
                },
                start + 0.9
              );
          });
        }
      });

      media.add("(max-width: 767px)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".project-flight-card");
        gsap.set(cards, { clearProps: "transform" });

        cards.forEach((card) => {
          gsap.from(card, {
            opacity: 0,
            y: 60,
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
              end: "top 60%",
              scrub: 1,
            },
          });
        });
      });

      gsap.utils.toArray<HTMLElement>(".scroll-blur").forEach((heading) => {
        gsap.from(heading, {
          opacity: 0,
          filter: "blur(16px)",
          ease: "none",
          scrollTrigger: {
            trigger: heading,
            start: "top 95%",
            end: "top 55%",
            scrub: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-glass-reveal]").forEach((element) => {
        gsap.from(element, {
          opacity: 0,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: {
            trigger: element,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        });
      });

      document.querySelectorAll<HTMLElement>("[data-count-to]").forEach((counter, index) => {
        const rawValue = counter.dataset.countTo;
        const targetValue = Number.parseFloat(rawValue ?? "");
        if (!rawValue || Number.isNaN(targetValue)) return;

        const decimalPlaces = rawValue.includes(".") ? rawValue.split(".")[1].length : 0;
        const padded = decimalPlaces === 0 && rawValue.startsWith("0");
        const count = { value: 0 };

        gsap.to(count, {
          value: targetValue,
          duration: 1.5,
          delay: index * 0.2,
          ease: "power1.out",
          onUpdate: () => {
            const rounded = Math.round(count.value);
            counter.textContent = decimalPlaces
              ? count.value.toFixed(decimalPlaces)
              : padded
                ? String(rounded).padStart(rawValue.length, "0")
                : String(rounded);
          },
          scrollTrigger: {
            trigger: counter,
            start: "top 85%",
            toggleActions: "restart none none reset",
          },
        });
      });
    });

    const handleAnchorClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
      const href = link?.getAttribute("href");
      if (!href || href === "#") return;

      const destination = document.getElementById(href.slice(1));
      if (!destination) return;

      event.preventDefault();
      if (window.location.hash !== href) {
        window.history.pushState(null, "", href);
      }
      lenis.scrollTo(destination, { offset: -80 });
    };

    const handleButtonClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const button = event.target.closest(".glass-red");
      if (!button) return;

      const bounds = button.getBoundingClientRect();
      const originX = event.clientX || bounds.left + bounds.width / 2;
      const originY = event.clientY || bounds.top + bounds.height / 2;

      for (let index = 0; index < 18; index += 1) {
        const spark = document.createElement("i");
        spark.className = "spark";
        spark.setAttribute("aria-hidden", "true");
        document.body.appendChild(spark);

        const angle = gsap.utils.random(0, 360);
        const distance = gsap.utils.random(60, 220);
        const radians = (angle * Math.PI) / 180;

        gsap.set(spark, {
          left: originX,
          top: originY,
          width: gsap.utils.random(20, 80),
          rotation: angle,
        });
        gsap.to(spark, {
          x: Math.cos(radians) * distance,
          y: Math.sin(radians) * distance,
          opacity: 0,
          duration: gsap.utils.random(0.4, 0.9),
          ease: "power3.out",
          onComplete: () => spark.remove(),
        });
      }
    };

    document.addEventListener("click", handleAnchorClick);
    document.addEventListener("click", handleButtonClick);
    ScrollTrigger.refresh();

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      document.removeEventListener("click", handleButtonClick);
      unsubscribeScroll();
      unsubscribePortrait();
      gsap.ticker.remove(tickLenis);
      gsap.ticker.remove(settlePortrait);
      gsap.ticker.lagSmoothing(500, 33);
      media.revert();
      context.revert();
      gsap.killTweensOf(".portrait-photo", "rotation");
      lenis.destroy();
    };
  }, []);

  return null;
}
