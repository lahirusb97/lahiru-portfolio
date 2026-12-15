import type { Metadata } from "next";
import Link from "next/link";
import { featuredProjects, projects } from "@/content/projects";
import ProjectCard from "@/components/home/ProjectCard";
import { Eyebrow, TagList } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Work",
  description: "Production systems I've built for hotels, clinics and retail, with case studies.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  const more = projects.filter((p) => !p.featured);

  return (
    <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
      <Eyebrow>Work</Eyebrow>
      <h1 className="mt-3 max-w-[16ch] text-h1">Systems I&apos;ve built and run</h1>
      <p className="mt-6 max-w-[60ch] text-lead text-fg-muted">
        Most of this is client work in private repositories, so each case study explains the problem, the decisions and
        the result instead of linking to code.
      </p>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {featuredProjects.map((p, i) => (
          <ProjectCard key={p.slug} project={p} large={i === 0} />
        ))}
      </div>

      {more.length > 0 && (
        <section aria-labelledby="more-work" className="mt-20 max-w-3xl">
          <h2 id="more-work" className="text-h3">
            More work
          </h2>
          <ul className="mt-6 divide-y divide-line">
            {more.map((p) => (
              <li key={p.slug} className="py-5">
                <h3 className="text-h4">{p.title}</h3>
                <p className="mt-1 text-fg-muted">{p.summary}</p>
                <div className="mt-3">
                  <TagList tags={p.tags} />
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      <p className="mt-16">
        <Link href="/" className="text-small text-fg-muted hover:text-fg">
          ← Back home
        </Link>
      </p>
    </div>
  );
}
