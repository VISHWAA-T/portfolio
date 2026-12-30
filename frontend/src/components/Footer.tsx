import { portfolioData } from "../data/portfolio";

export default function Footer() {
  const { brand, nav, contact } = portfolioData;
  const socialLinks = [
    { label: "GitHub", href: contact.github },
    { label: "LinkedIn", href: contact.linkedin },
    { label: "Email", href: `mailto:${contact.email}` },
  ];

  return (
    <footer className="glass-bar w-full border-t border-white/5 px-6 py-14 text-white md:px-16">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 md:flex-row">
        <div className="flex flex-col items-center gap-1 md:items-start">
          <a
            href="#home"
            className="flex items-center text-2xl font-semibold uppercase tracking-tight"
          >
            <span className="text-red-600 drop-shadow-[0_0_10px_rgba(220,38,38,0.8)]">
              {brand.firstLetter}
            </span>
            <span>{brand.rest}</span>
          </a>
          <p className="font-mono text-xs uppercase tracking-widest text-gray-400">
            {brand.role}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {socialLinks.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("http") ? "_blank" : undefined}
              rel={s.href.startsWith("http") ? "noreferrer noopener" : undefined}
              className="glass-chip rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider text-gray-300 transition-all hover:scale-105 hover:text-white"
            >
              {s.label}
            </a>
          ))}
        </div>

        <div className="flex flex-col items-center gap-3 md:items-end">
          <nav
            aria-label="Footer navigation"
          className="flex flex-wrap items-center justify-center gap-5 text-xs font-bold uppercase tracking-widest text-gray-400 md:text-sm"
          >
            {nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="transition-colors hover:text-red-500"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <p className="font-mono text-xs uppercase tracking-wider text-gray-500">
            © {new Date().getFullYear()} {brand.fullName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
