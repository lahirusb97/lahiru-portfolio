import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { site } from "@/content/site";
import { ButtonLink } from "@/components/ui/primitives";
import Character from "@/components/character/Character";

const socials = [
  { href: site.links.github, label: "GitHub", Icon: FiGithub },
  { href: site.links.linkedin, label: "LinkedIn", Icon: FiLinkedin },
  { href: `mailto:${site.email}`, label: "Email", Icon: FiMail },
];

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="mx-auto max-w-6xl px-5 pb-24 pt-16 sm:px-8 md:pt-24">
      <div className="grid items-center gap-12 md:grid-cols-[1.2fr_1fr]">
        <div>
          <h1 id="hero-title" className="text-display">
            {site.name}
          </h1>
          <p className="mt-5 text-h3 font-medium text-brand-text">{site.role}</p>
          <p className="mt-5 max-w-[38ch] text-lead text-fg-muted">{site.tagline}</p>

          <ul aria-label="Highlights" className="mt-8 grid max-w-xl grid-cols-1 gap-2 sm:grid-cols-2">
            {site.proof.map((p) => (
              <li key={p.label} className="flex flex-col rounded-lg border border-line bg-card px-4 py-3">
                <span className="text-small font-semibold text-fg">{p.label}</span>
                <span className="text-small text-fg-muted">{p.detail}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <ButtonLink href="#work">View work</ButtonLink>
            {site.resume && (
              <ButtonLink href={site.resume} variant="secondary">
                Résumé (PDF)
              </ButtonLink>
            )}
            <ul className="ml-1 flex items-center gap-1" aria-label="Profiles">
              {socials.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="block rounded-md p-2 text-fg-muted transition-colors hover:text-brand-text"
                  >
                    <Icon size={20} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Text comes first in the DOM, so on mobile the character sits below it. */}
        <Character className="mx-auto w-full max-w-sm md:max-w-md" />
      </div>
    </section>
  );
}
