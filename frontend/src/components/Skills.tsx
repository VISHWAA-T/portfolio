import { useEffect, useRef, useState } from "react";
import {
  siC,
  siExpress,
  siGit,
  siJavascript,
  siMongodb,
  siMysql,
  siNodedotjs,
  siPostgresql,
  siReact,
  type SimpleIcon,
} from "simple-icons";
import { portfolioData } from "../data/portfolio";

const TAU = Math.PI * 2;
type Vec3 = [number, number, number];
type Projected = [number, number, number, number];

const techIcons: Partial<Record<string, SimpleIcon>> = {
  "React.js": siReact,
  JavaScript: siJavascript,
  "Node.js": siNodedotjs,
  "Express.js": siExpress,
  MongoDB: siMongodb,
  MySQL: siMysql,
  PostgreSQL: siPostgresql,
  C: siC,
  Git: siGit,
};

const unit = (y: number, a: number): Vec3 => {
  const r = Math.sqrt(1 - y * y);
  return [Math.cos(a) * r, y, Math.sin(a) * r];
};

export default function Skills() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const [canvasUnavailable, setCanvasUnavailable] = useState(false);
  const { skills } = portfolioData;
  const skillItems = skills.items;
  const showStaticList = prefersReducedMotion || canvasUnavailable;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setPrefersReducedMotion(media.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (showStaticList) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const g = canvas.getContext("2d");
    if (!g) {
      setCanvasUnavailable(true);
      return;
    }

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const skillNodes = skillItems.map((s, i) => ({ s, p: unit(-0.65 + i * 0.26, i * 2.5) }));
    const dust = Array.from({ length: 420 }, (_, i) => unit(1 - 2 * (i + 0.5) / 420, i * 2.39996));

    let ry = 0;
    let rx = -0.25;
    let last: { x: number; y: number } | null = null;
    let raf = 0;

    const proj = ([x, y, z]: Vec3, R = 270): Projected => {
      const a = x * Math.cos(ry) + z * Math.sin(ry);
      const c = z * Math.cos(ry) - x * Math.sin(ry);
      const b = y * Math.cos(rx) - c * Math.sin(rx);
      const d = y * Math.sin(rx) + c * Math.cos(rx);
      const k = 3.2 / (3.2 + d);
      return [400 + a * R * k, 400 + b * R * k, d, k];
    };

    const arc = (a: Vec3, b: Vec3, u: number): Projected => {
      const v: Vec3 = [
        a[0] + (b[0] - a[0]) * u,
        a[1] + (b[1] - a[1]) * u,
        a[2] + (b[2] - a[2]) * u,
      ];
      const l = Math.hypot(v[0], v[1], v[2]);
      const h = 1 + Math.sin(u * Math.PI) * 0.18;
      return proj([v[0] / l * h, v[1] / l * h, v[2] / l * h]);
    };

    const glow = (p: Projected, r: number) => {
      const f = g.createRadialGradient(p[0], p[1], 0, p[0], p[1], r);
      f.addColorStop(0, "#fff");
      f.addColorStop(0.25, "#ff3b52");
      f.addColorStop(1, "#ff3b5200");
      g.fillStyle = f;
      g.beginPath();
      g.arc(p[0], p[1], r, 0, TAU);
      g.fill();
    };

    const frame = (ms: number) => {
      const t = still ? 0 : ms / 1000;
      if (!last && !still) ry += 0.004;
      g.clearRect(0, 0, 800, 800);

      for (const d of dust) {
        const p = proj(d);
        g.fillStyle = `rgba(255,80,100,${0.55 - p[2] * 0.4})`;
        g.beginPath();
        g.arc(p[0], p[1], 2.2 * p[3], 0, TAU);
        g.fill();
      }

      skillNodes.slice(1).forEach((n, i) => {
        const a = skillNodes[i].p;
        g.strokeStyle = "#ff2945";
        g.lineWidth = 2.5;
        g.shadowColor = "#ff2945";
        g.shadowBlur = 14;
        g.beginPath();
        for (let u = 0; u <= 1.001; u += 0.04) {
          const p = arc(a, n.p, u);
          g.lineTo(p[0], p[1]);
        }
        g.stroke();
        g.shadowBlur = 0;
        glow(arc(a, n.p, (t * 0.5 + i * 0.25) % 1), 14);
      });

      skillNodes
        .map((n) => ({ s: n.s, q: proj(n.p) }))
        .sort((a, b) => b.q[2] - a.q[2])
        .forEach(({ s, q }) => {
          const k = q[3];
          g.globalAlpha = q[2] > 0 ? 0.55 : 1;
          glow(q, 28 * k);
          g.font = `700 ${24 * k}px system-ui`;
          const w = g.measureText(s).width + 28 * k;
          g.fillStyle = "#2a0e16e6";
          g.strokeStyle = "#ff5a6e";
          g.lineWidth = 1.5;
          g.beginPath();
          g.roundRect(q[0] - w / 2, q[1] + 22 * k, w, 40 * k, 20 * k);
          g.fill();
          g.stroke();
          g.fillStyle = "#fff";
          g.textAlign = "center";
          g.textBaseline = "middle";
          g.fillText(s, q[0], q[1] + 43 * k);
          g.globalAlpha = 1;
        });

      if (!still) raf = requestAnimationFrame(frame);
    };

    const onPointerDown = (event: PointerEvent) => {
      last = { x: event.clientX, y: event.clientY };
      try {
        canvas.setPointerCapture(event.pointerId);
      } catch {
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!last || still) return;
      ry -= (event.clientX - last.x) * 0.008;
      rx = Math.max(-1, Math.min(1, rx - (event.clientY - last.y) * 0.008));
      last = { x: event.clientX, y: event.clientY };
    };

    const onPointerUp = () => {
      last = null;
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);

    const observer = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(raf);
        if (entry.isIntersecting) raf = requestAnimationFrame(frame);
      },
      { threshold: 0.2 }
    );
    observer.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerUp);
    };
  }, [showStaticList, skillItems]);

  return (
    <section
      id="skills"
      className="relative w-full border-t border-white/5 px-6 py-24 text-gray-100 md:px-12 md:py-28 lg:px-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center text-center">
          <span className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#a31515] md:text-base">
            {skills.eyebrow}
          </span>
          <h2 className="blur-heading text-5xl font-semibold uppercase tracking-tight text-white sm:text-6xl md:text-8xl">
            {skills.heading}
          </h2>
          <div className="mt-3 h-1.5 w-20 rounded-full bg-[#a31515]" />
        </div>

        <div className="mt-16 flex justify-center">
          {showStaticList ? (
            <ul className="flex flex-wrap justify-center gap-3">
              {skillItems.map((skill) => (
                <li
                  key={skill}
                  className="glass-chip rounded-full px-4 py-2 text-sm font-semibold text-gray-200"
                >
                  {skill}
                </li>
              ))}
            </ul>
          ) : (
            <>
              <canvas
                ref={canvasRef}
                width={800}
                height={800}
                aria-hidden="true"
                className="block h-auto aspect-square w-full max-w-[640px] cursor-grab touch-pan-y"
              />
              <div className="sr-only">
                <h3>Skills</h3>
                <ul>
                  {skillItems.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </div>

        <div className="relative mt-16">
          <div className="mb-6 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a31515]">
              Languages &amp; Tools
            </p>
            <h3 className="tech-stack-heading mt-2 text-white">MY TECH STACK.</h3>
          </div>
          <ul className="flex flex-wrap justify-center gap-6">
            {skills.techStack.map((item) => {
              const icon = techIcons[item];

              return (
                <li
                  key={item}
                  className="glass glass-grid-card rise-item tech-stack-card max-w-[10rem] flex-[0_1_9.5rem] rounded-2xl px-3 py-5 text-center"
                >
                  {icon ? (
                    <svg
                      className="tech-stack-logo"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      style={{ color: `#${icon.hex}` }}
                      aria-hidden="true"
                    >
                      <path d={icon.path} />
                    </svg>
                  ) : (
                    <span className="tech-stack-mark" aria-hidden="true">
                      {item.slice(0, 1)}
                    </span>
                  )}
                  <span className="text-xs font-semibold text-gray-200 md:text-sm">{item}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
