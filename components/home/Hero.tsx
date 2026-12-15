import Link from "next/link";
import type { IconType } from "react-icons";
import { LuArrowUpRight, LuBot, LuHotel, LuStethoscope, LuUtensils } from "react-icons/lu";
import { FiArrowRight, FiArrowUpRight, FiGithub, FiMail } from "react-icons/fi";
import { site } from "@/content/site";
import Portrait from "@/components/character/Portrait";

// Character-led hero: you in the centre, wired to the four real systems you've built.
// Desktop: the proof cards float around the character with connector lines.
// Mobile/tablet: the cards drop into a grid under the character (no lines).

const cardPosition = [
  "lg:left-0 lg:top-[25%]",
  "lg:left-0 lg:top-[75%]",
  "lg:right-0 lg:top-[25%]",
  "lg:right-0 lg:top-[75%]",
];

const kindIcon: Record<string, IconType> = {
  Hotels: LuHotel,
  Restaurants: LuUtensils,
  Clinics: LuStethoscope,
  AI: LuBot,
};

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="hero relative mx-auto flex min-h-[calc(100svh-4.75rem)] max-w-6xl flex-col justify-center px-5 pb-8 pt-4 text-center sm:px-8">
      <p className="inline-flex items-center gap-2 self-center rounded-full border border-line bg-card px-3.5 py-1 text-small text-fg-muted">
        <span aria-hidden="true" className="h-2 w-2 rounded-full bg-brand" />
        Open to remote roles
      </p>

      <p className="mt-[clamp(0.5rem,2svh,1.5rem)] text-h4 font-medium">
        {site.name} <span className="text-fg-muted">·</span> <span className="text-brand-text">{site.role}</span>
      </p>

      <h1 id="hero-title" className="hero-title mx-auto mt-[clamp(0.25rem,1.5svh,1rem)] max-w-[24ch]">
        {site.headline}
      </h1>

      <p className="hero-lead mx-auto mt-[clamp(0.5rem,2svh,1.25rem)] max-w-[52ch] text-fg-muted">{site.tagline}</p>

      <div className="mt-[clamp(0.75rem,3svh,2rem)] flex flex-wrap items-center justify-center gap-3">
        <Link
          href="#work"
          className="inline-flex items-center gap-2 rounded-md bg-brand px-5 py-2.5 text-small font-semibold text-on-brand hover:brightness-110"
        >
          View work <FiArrowRight aria-hidden="true" />
        </Link>
        {site.resume && (
          <a href={site.resume} className="rounded-md border border-line bg-card px-5 py-2.5 text-small font-semibold hover:border-brand">
            Résumé (PDF)
          </a>
        )}
        <a
          href={site.links.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-md border border-line bg-card px-5 py-2.5 text-small font-semibold hover:border-brand"
        >
          LinkedIn <FiArrowUpRight aria-hidden="true" />
        </a>
        <a href={site.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="rounded-md p-2.5 text-fg hover:text-brand-text">
          <FiGithub size={20} aria-hidden="true" />
        </a>
        <a href={`mailto:${site.email}`} aria-label="Email" className="rounded-md p-2.5 text-fg hover:text-brand-text">
          <FiMail size={20} aria-hidden="true" />
        </a>
      </div>

      {/* Stage */}
      <div className="relative mx-auto mt-[clamp(0.75rem,3svh,2.5rem)] w-full max-w-5xl 2xl:max-w-6xl lg:flex lg:min-h-[calc((var(--card-h)+1rem)*2)] lg:items-center lg:justify-center">
        {/* connector lines (desktop only, decorative) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1000 400"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
        >
          <g fill="none" stroke="var(--color-accent)" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="5 6">
            <path d="M219 100 C330 100 400 150 500 170" vectorEffect="non-scaling-stroke" />
            <path d="M219 300 C330 300 400 250 500 230" vectorEffect="non-scaling-stroke" />
            <path d="M781 100 C670 100 600 150 500 170" vectorEffect="non-scaling-stroke" />
            <path d="M781 300 C670 300 600 250 500 230" vectorEffect="non-scaling-stroke" />
          </g>
        </svg>

        <Portrait priority className="w-[clamp(9rem,min(34svh,62vw),28rem)]" />

        <ul aria-label="Systems I've built" className="mt-[clamp(0.75rem,2.5svh,2rem)] grid grid-cols-2 gap-2.5 text-left sm:gap-3 lg:mt-0 lg:block">
          {site.proof.map((p, i) => {
            const Icon = kindIcon[p.kind] ?? LuBot;
            const inner = (
              <>
                <span aria-hidden="true" className="absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-brand/50 to-transparent" />
                <span className="hero-card-top items-center gap-2">
                  <span aria-hidden="true" className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-brand/25 to-brand/5 text-brand-text ring-1 ring-brand/25">
                    <Icon size={15} />
                  </span>
                  <span className="hero-card-stat min-w-0 truncate rounded-full border border-brand/25 bg-brand/10 px-2.5 py-0.5 text-[0.78rem] font-medium leading-5 text-brand-text">
                    <span className="sr-only">{p.kind}: </span>
                    {p.stat}
                  </span>
                </span>
                <span className="hero-card-name mt-2.5 flex items-center gap-1.5 text-small font-semibold leading-snug text-fg">
                  {p.label}
                  {p.href && <LuArrowUpRight aria-hidden="true" size={14} className="shrink-0 text-fg-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-text" />}
                </span>
                <span className="hero-card-detail block text-label text-fg-muted">{p.role}</span>
                <p className="hero-card-points mt-2 border-t border-line/70 pt-2 text-[0.8125rem] leading-snug text-fg-muted">{p.about}</p>
              </>
            );
            const cls =
              "group relative block overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-card/90 to-card/60 p-3 shadow-lg shadow-black/20 backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:border-brand/70 hover:shadow-brand/10 sm:p-3.5";
            return (
              <li key={p.label} className={`lg:absolute lg:w-72 xl:w-[21rem] lg:-translate-y-1/2 ${cardPosition[i]}`}>
                {p.href ? (
                  <Link href={p.href} className={cls}>
                    {inner}
                  </Link>
                ) : (
                  <div className={cls}>{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
