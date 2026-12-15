import Link from "next/link";
import { featuredProjects } from "@/content/projects";
import { experience, earlierCareer } from "@/content/experience";
import { posts, formatDate } from "@/content/posts";
import { site, howIWork } from "@/content/site";
import { SectionHeading, TagList, TextLink } from "@/components/ui/primitives";
import ProjectCard from "./ProjectCard";
import ContactSection from "./ContactSection";

const section = "mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28";
const readable = "max-w-3xl";

export function SelectedWork() {
  return (
    <section aria-labelledby="work" className={section}>
      <SectionHeading id="work" eyebrow="01 · Work" title="Selected work" action={<TextLink href="/work">All work →</TextLink>} />
      <div className="grid gap-6 md:grid-cols-2">
        {featuredProjects.map((p, i) => (
          <ProjectCard key={p.slug} project={p} large={i === 0} />
        ))}
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section aria-labelledby="experience" className={section}>
      <SectionHeading id="experience" eyebrow="02 · Experience" title="Where I've worked" />
      <ol className={`${readable} space-y-10`}>
        {experience.map((role) => (
          <li key={`${role.company}-${role.title}`} className="grid gap-2 sm:grid-cols-[9rem_1fr] sm:gap-6">
            <p className="pt-1 font-mono text-small text-fg-muted">{role.period}</p>
            <div>
              <h3 className="text-h4">
                {role.title} ·{" "}
                {role.companyUrl ? (
                  <a href={role.companyUrl} target="_blank" rel="noopener noreferrer" className="text-brand-text hover:underline">
                    {role.company}
                  </a>
                ) : (
                  <span className="text-brand-text">{role.company}</span>
                )}
              </h3>
              <ul className="mt-2 space-y-1.5 text-fg-muted">
                {role.bullets.map((b) => (
                  <li key={b}>
                    {b}
                  </li>
                ))}
              </ul>
              <div className="mt-3">
                <TagList tags={role.tags} />
              </div>
            </div>
          </li>
        ))}
      </ol>
      <p className={`${readable} mt-12 text-small text-fg-muted sm:pl-[10.5rem]`}>{earlierCareer}</p>
    </section>
  );
}

export function Writing() {
  // Hidden until at least one post is published (no "coming soon" sections).
  if (posts.length === 0) return null;
  return (
    <section aria-labelledby="writing" className={section}>
      <SectionHeading id="writing" eyebrow="03 · Writing" title="Notes from real projects" action={<TextLink href="/writing">All posts →</TextLink>} />
      <ul className={`${readable} divide-y divide-line`}>
        {posts.slice(0, 3).map((post) => (
          <li key={post.slug} className="grid gap-1 py-6 sm:grid-cols-[9rem_1fr] sm:gap-6">
            <time dateTime={post.date} className="pt-1 font-mono text-small text-fg-muted">
              {formatDate(post.date)}
            </time>
            <div>
              <Link href={`/writing/${post.slug}`} className="text-h4 hover:text-brand-text">
                {post.title}
                {post.draft && <span className="ml-2 font-mono text-label font-normal uppercase text-fg-muted">draft · dev only</span>}
              </Link>
              <p className="mt-1.5 text-fg-muted">{post.summary}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function About() {
  return (
    <section aria-labelledby="about" className={section}>
      <SectionHeading id="about" eyebrow="04 · About" title="From the front desk to hotel software" />
      <div className={`${readable} space-y-5 text-lead text-fg-muted`}>
        <p>
          Before I wrote code I worked guest service at a Cinnamon hotel, and taught myself web development after shifts.
          That is still how I work: I learn how a business really runs before I decide what to build.
        </p>
        <p>
          Today I build for clinics, restaurants and hotels, connect what I build to the tools they already use, take it
          live and keep it running.
        </p>
      </div>

      <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-label="How I work">
        {howIWork.map((s, i) => (
          <li key={s.step} className="rounded-xl border border-line bg-card p-5">
            <p className="font-mono text-label text-brand-text">0{i + 1}</p>
            <h3 className="mt-3 text-h4">{s.step}</h3>
            <p className="mt-2 text-small text-fg-muted">{s.text}</p>
          </li>
        ))}
      </ol>

      <div className="mt-10">
        <p className="mb-4 font-mono text-label uppercase text-fg-muted">Stack I use most</p>
        <TagList tags={site.stack} label="Stack" />
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section aria-labelledby="contact" className={section}>
      <SectionHeading id="contact" eyebrow="05 · Contact" title="Let's talk" />
      <ContactSection />
    </section>
  );
}
