import { FiGithub, FiLinkedin } from "react-icons/fi";
import { site } from "@/content/site";
import Character from "@/components/character/Character";
import CopyEmail from "./CopyEmail";
import ContactForm from "./ContactForm";

export default function ContactSection() {
  return (
    <div className="grid gap-10 md:grid-cols-[1.4fr_1fr] md:items-center">
      <div className="max-w-2xl">
        <p className="max-w-[48ch] text-lead text-fg-muted">{site.availability}</p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${site.email}`}
            className="rounded-md bg-brand px-5 py-2.5 text-small font-semibold text-on-brand hover:brightness-110"
          >
            {site.email}
          </a>
          <CopyEmail email={site.email} />
        </div>

        <ul className="mt-6 flex flex-wrap gap-5 text-small">
          <li>
            <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-fg-muted hover:text-fg">
              <FiLinkedin aria-hidden="true" /> LinkedIn
            </a>
          </li>
          <li>
            <a href={site.links.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-fg-muted hover:text-fg">
              <FiGithub aria-hidden="true" /> GitHub
            </a>
          </li>
          {site.resume && (
            <li>
              <a href={site.resume} className="text-fg-muted hover:text-fg">
                Résumé (PDF)
              </a>
            </li>
          )}
        </ul>

        <details className="mt-10 rounded-xl border border-line bg-card p-5 [&_summary::-webkit-details-marker]:hidden">
          <summary className="cursor-pointer list-none font-medium">
            <span aria-hidden="true" className="mr-2 text-brand-text">+</span>
            Or send a message here
          </summary>
          <ContactForm />
        </details>
      </div>

      {/* Small reprise of the character (decorative here; the hero one is labelled). */}
      <div aria-hidden="true" className="hidden md:block">
        <Character idPrefix="contact-" className="mx-auto w-full max-w-xs opacity-90" />
      </div>
    </div>
  );
}
