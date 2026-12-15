"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FiArrowRight } from "react-icons/fi";
import { site } from "@/content/site";

// Floating glass bar. Highlights the section you're reading (home page) or the
// section you're in (/work, /writing). Gets a stronger surface once you scroll.

const nav = [
  { href: "/#work", label: "Work", id: "work", path: "/work" },
  { href: "/#experience", label: "Experience", id: "experience" },
  { href: "/#writing", label: "Writing", id: "writing", path: "/writing" },
  { href: "/#about", label: "About", id: "about" },
  { href: "/#contact", label: "Contact", id: "contact" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [section, setSection] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy: only on the home page.
  useEffect(() => {
    if (pathname !== "/") return; // other pages highlight by path; the observer re-syncs on return
    const targets = nav.map((n) => document.getElementById(n.id)).filter((el): el is HTMLElement => !!el);
    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target.id);
          else visible.delete(e.target.id);
        }
        // the last visible heading in page order wins
        const current = nav.map((n) => n.id).filter((id) => visible.has(id)).pop();
        if (current) setSection(current);
        else if (window.scrollY < 200) setSection(null);
      },
      { rootMargin: "-15% 0px -65% 0px" },
    );
    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, [pathname]);

  const isActive = (item: (typeof nav)[number]) =>
    pathname === "/" ? section === item.id : !!item.path && pathname.startsWith(item.path);

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-5">
      <div
        className={`mx-auto max-w-5xl rounded-2xl border backdrop-blur-xl transition-[background-color,box-shadow,border-color] duration-300 ${
          scrolled
            ? "border-line bg-page/80 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.6)]"
            : "border-transparent bg-page/30"
        }`}
      >
        <div className="flex items-center justify-between gap-3 px-3 py-2 sm:px-4">
          <Link href="/" aria-label={`${site.name}, home`} className="flex items-center gap-2.5 rounded-lg py-1 pr-2">
            <span className="whitespace-nowrap text-h4 text-fg">{site.name}</span>
          </Link>

          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {nav.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item) ? "true" : undefined}
                    className={`block rounded-lg px-3.5 py-1.5 text-small font-medium transition-colors ${
                      isActive(item) ? "bg-card text-fg" : "text-fg-muted hover:text-fg"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            {site.resume && (
              <a
                href={site.resume}
                className="rounded-lg border border-line px-3 py-1.5 text-small font-medium text-fg hover:border-brand max-sm:hidden"
              >
                Résumé
              </a>
            )}
            <Link
              href="/#contact"
              className="group inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-brand px-3.5 py-1.5 text-small font-semibold text-on-brand hover:brightness-110"
            >
              <span aria-hidden="true" className="h-1.5 w-1.5 animate-pulse rounded-full bg-on-brand/70" />
              Let&apos;s talk
              <FiArrowRight aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        {/* Phones and small tablets: the links get their own scrollable row. */}
        <nav aria-label="Main (compact)" className="border-t border-line md:hidden">
          <ul className="flex gap-1 overflow-x-auto px-2 py-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {nav.map((item) => (
              <li key={item.id} className="shrink-0">
                <Link
                  href={item.href}
                  aria-current={isActive(item) ? "true" : undefined}
                  className={`block rounded-lg px-3 py-1.5 text-small font-medium transition-colors ${
                    isActive(item) ? "bg-card text-fg" : "text-fg-muted"
                  }`}
                >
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
