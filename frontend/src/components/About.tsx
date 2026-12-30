import { portfolioData } from "../data/portfolio";
import { Download } from "lucide-react";

export default function About() {
  const { about, hero, journey } = portfolioData;

  return (
    <section
      id="about"
      className="relative w-full border-t border-white/5 px-6 py-24 text-gray-100 md:px-12 md:py-28 lg:px-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center text-center">
          <span className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#a31515] md:text-base">
            {about.eyebrow}
          </span>
          <h2 className="blur-heading text-5xl font-semibold uppercase tracking-tight text-white sm:text-6xl md:text-8xl">
            {about.heading}
          </h2>
          <div className="mt-3 h-1.5 w-20 rounded-full bg-[#a31515]" />
        </div>

        <div className="mt-14 grid grid-cols-1 items-start gap-12 lg:grid-cols-[1.18fr_0.82fr]">
          {/* Bio + Technologies + Areas of Focus */}
          <div className="space-y-6">
            <div className="glass rise-item rounded-3xl p-6 sm:p-8">
              <p className="text-base leading-relaxed text-gray-200 md:text-2xl">{about.bio}</p>
              <a
                href={hero.resume.href}
                target="_blank"
                rel="noreferrer noopener"
                download={hero.resume.fileName}
                className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-200 underline decoration-[#ff4655] underline-offset-4 transition hover:text-white"
              >
                <Download size={14} aria-hidden="true" />
                {hero.resume.label}
              </a>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="glass rise-item rounded-2xl p-5">
                <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#a31515]">
                  Technologies
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {about.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="glass-chip rounded-full px-3 py-1 text-xs font-semibold text-gray-200"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="glass rise-item rounded-2xl p-5">
                <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#a31515]">
                  Areas of Focus
                </h3>
                <ul className="mt-3 space-y-1.5 text-sm text-gray-200">
                  {about.areasOfFocus.map((area) => (
                    <li key={area} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#d81e2f]" aria-hidden="true" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="glass rise-item rounded-2xl p-6">
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#ff4655]">
                Experience &amp; Education
              </h3>
              <ol className="mt-4 space-y-4">
                {journey.items
                  .filter((entry) => entry.label !== "Leadership")
                  .map((entry) => (
                    <li key={entry.title} className="border-l-2 border-[#ff4655]/60 pl-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-400">
                        {entry.label} · {entry.meta}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-white sm:text-base">
                        {entry.title}
                      </p>
                      {entry.detail ? (
                        <p className="mt-1 text-sm text-gray-300">{entry.detail}</p>
                      ) : null}
                    </li>
                  ))}
              </ol>
            </div>
          </div>

          {/* Swinging Hanging Portrait Frame */}
          <div id="frame" className="flex justify-end mt-6">
            <div className="sway-wrap max-h-[55vh] w-full max-w-[320px]">
              <svg width="200" height="64" className="mx-auto block" aria-hidden="true">
                <path d="M10 64L100 4L190 64" fill="none" stroke="#888" strokeWidth="1.5" />
                <circle cx="100" cy="4" r="4" fill="#ccc" />
              </svg>
              <figure className="w-full rounded-xl border-[10px] border-[#17131a] bg-[#0c0c10] shadow-[0_24px_55px_#000]">
                <img
                  src={about.portrait.src}
                  alt={about.portrait.alt}
                  className="aspect-[4/4.5] w-full rounded-sm object-cover object-top"
                />
                <figcaption className="bg-[#17131a] pt-2.5 pb-1 text-center text-xs font-semibold uppercase tracking-[0.14em] text-gray-300">
                  {about.portrait.caption}
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
