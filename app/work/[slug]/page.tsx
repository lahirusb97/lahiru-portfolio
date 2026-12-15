import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudySlugs, getProject, statusLabel } from "@/content/projects";
import { TagList } from "@/components/ui/primitives";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudySlugs.map((slug) => ({ slug }));
}

export async function generateMetadata(props: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.title}: case study`,
    description: project.summary,
    alternates: { canonical: `/work/${slug}` },
  };
}

export default async function CaseStudyPage(props: PageProps<"/work/[slug]">) {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project || !caseStudySlugs.includes(slug)) notFound();

  const { default: Content, facts } = (await import(`@/content/work/${slug}.mdx`)) as {
    default: React.ComponentType;
    facts: { role: string; timeline: string };
  };

  const index = caseStudySlugs.indexOf(slug);
  const prev = getProject(caseStudySlugs[index - 1] ?? "");
  const next = getProject(caseStudySlugs[index + 1] ?? "");

  return (
    <article className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
      <Link href="/work" className="text-small text-fg-muted hover:text-fg">
        ← All work
      </Link>

      <header className="mt-8 max-w-4xl">
        <h1 className="text-h1">{project.title}</h1>
        <p className="mt-6 max-w-[60ch] text-lead text-fg-muted">{project.summary}</p>
      </header>

      <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_16rem]">
        <div className="prose">
          <Content />
        </div>

        <aside aria-label="Project facts" className="order-first lg:order-last">
          <dl className="space-y-4 rounded-xl border border-line bg-card p-5 text-small lg:sticky lg:top-24">
            <div>
              <dt className="font-mono text-label uppercase text-fg-muted">Role</dt>
              <dd className="mt-1">{facts.role}</dd>
            </div>
            <div>
              <dt className="font-mono text-label uppercase text-fg-muted">Timeline</dt>
              <dd className="mt-1">{facts.timeline}</dd>
            </div>
            <div>
              <dt className="font-mono text-label uppercase text-fg-muted">Status</dt>
              <dd className="mt-1">{statusLabel[project.status]}</dd>
            </div>
            {project.metric && (
              <div>
                <dt className="font-mono text-label uppercase text-fg-muted">Proof</dt>
                <dd className="mt-1">
                  <span className="font-semibold text-brand-text">{project.metric.value}</span> {project.metric.label}
                </dd>
              </div>
            )}
            <div>
              <dt className="mb-2 font-mono text-label uppercase text-fg-muted">Stack</dt>
              <dd>
                <TagList tags={project.tags} />
              </dd>
            </div>
            {project.links.live && (
              <div>
                <dt className="font-mono text-label uppercase text-fg-muted">Links</dt>
                <dd className="mt-1">
                  <a href={project.links.live} target="_blank" rel="noopener noreferrer" className="text-brand-text hover:underline">
                    {project.links.live.replace(/^https?:\/\//, "")} ↗
                  </a>
                </dd>
              </div>
            )}
          </dl>
        </aside>
      </div>

      <nav aria-label="More case studies" className="mt-20 flex justify-between gap-4 border-t border-line pt-8 text-small">
        {prev ? (
          <Link href={`/work/${prev.slug}`} className="text-fg-muted hover:text-fg">
            ← {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={`/work/${next.slug}`} className="text-fg-muted hover:text-fg">
            {next.title} →
          </Link>
        )}
      </nav>
    </article>
  );
}
