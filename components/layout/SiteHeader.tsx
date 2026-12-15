import Link from "next/link";
import { site } from "@/content/site";

const nav = [
  { href: "/#work", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#writing", label: "Writing" },
  { href: "/#contact", label: "Contact" },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-page/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-3 sm:px-8">
        <Link href="/" className="text-h4 text-fg">
          {site.name}
        </Link>

        {site.resume && (
          <a
            href={site.resume}
            className="rounded-md border border-brand px-3 py-1 text-small font-medium text-brand-text transition-colors hover:bg-brand hover:text-on-brand sm:order-last"
          >
            Résumé
          </a>
        )}

        <nav aria-label="Main" className="w-full sm:w-auto">
          <ul className="flex gap-5 text-small text-fg-muted">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-fg">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
