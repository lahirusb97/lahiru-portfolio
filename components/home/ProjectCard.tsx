import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import { type Project, statusLabel } from "@/content/projects";
import { TagList } from "@/components/ui/primitives";

export default function ProjectCard({ project, large = false }: { project: Project; large?: boolean }) {
  const caseStudyHref = `/work/${project.slug}`;

  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-xl border border-line bg-card transition-colors hover:border-brand/60 ${
        large ? "md:col-span-2" : ""
      }`}
    >
      {/* No thumbnail yet → no image area (better than an empty placeholder). */}
      {project.thumbnail && (
        <div className={`relative w-full overflow-hidden bg-page ${large ? "aspect-[16/7]" : "aspect-[16/9]"}`}>
          <Image
            src={project.thumbnail}
            alt=""
            fill
            sizes={large ? "(min-width: 768px) 1100px, 100vw" : "(min-width: 768px) 550px, 100vw"}
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </div>
      )}

      <div className={`flex flex-1 flex-col gap-4 ${large ? "p-7 sm:p-9" : "p-6 sm:p-7"}`}>
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-h3">
            {project.hasCaseStudy ? (
              <Link href={caseStudyHref} className="after:absolute after:inset-0 focus-visible:outline-none">
                {project.title}
              </Link>
            ) : (
              project.title
            )}
          </h3>
          <span className="mt-1.5 shrink-0 rounded-full border border-line px-2.5 py-1 font-mono text-label uppercase text-fg-muted">
            {statusLabel[project.status]}
          </span>
        </div>

        <p className={`text-fg-muted ${large ? "max-w-[60ch] text-lead" : ""}`}>{project.summary}</p>

        {project.metric && (
          <p className="text-small">
            <span className="tabular-nums font-semibold text-brand-text">{project.metric.value}</span>{" "}
            <span className="text-fg-muted">{project.metric.label}</span>
          </p>
        )}

        <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-2">
          <TagList tags={project.tags} />
          <div className="relative z-10 flex gap-4 text-small font-medium">
            {project.hasCaseStudy && (
              <Link href={caseStudyHref} className="text-brand-text underline-offset-4 hover:underline">
                Case study <span aria-hidden="true">→</span>
              </Link>
            )}
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-fg-muted hover:text-fg"
              >
                Live <FiArrowUpRight aria-hidden="true" />
                <span className="sr-only"> site for {project.title}</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
