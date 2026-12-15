import Link from "next/link";
import { featuredProjects } from "@/content/projects";
import { experience, earlierCareer } from "@/content/experience";
import { posts, formatDate } from "@/content/posts";
import { howIWork, skills } from "@/content/site";
import { SectionHeading, TagList, TextLink } from "@/components/ui/primitives";
import Timeline from "@/components/ui/Timeline";
import { LuBriefcase, LuCode, LuRocket, LuSprout } from "react-icons/lu";
import ProjectCard from "./ProjectCard";
import ContactSection from "./ContactSection";

const section = "mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28";
const readable = "max-w-3xl";

function roleIcon(role: { company: string; title: string }) {
  if (role.company === "Zenvixz") return <LuRocket />;
  if (role.title.includes("Intern")) return <LuSprout />;
  if (role.company === "Self-employed") return <LuBriefcase />;
  return <LuCode />;
}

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
      <Timeline
        label="Work experience"
        entries={experience.map((role) => ({
          id: `${role.company}-${role.title}`,
          date: role.period,
          icon: roleIcon(role),
          current: /now$/i.test(role.period) && role.title !== "Freelance Software Engineer",
          children: (
            <>
              <h3 className="text-h4">{role.title}</h3>
              <p className="mt-0.5 text-body font-medium">
                {role.companyUrl ? (
                  <a href={role.companyUrl} target="_blank" rel="noopener noreferrer" className="text-brand-text hover:underline">
                    {role.company}
                  </a>
                ) : (
                  <span className="text-brand-text">{role.company}</span>
                )}
              </p>
              <ul className="mt-3 space-y-1.5 text-fg-muted">
                {role.bullets.map((b) => (
                  <li key={b} className="flex gap-2.5">
                    <span aria-hidden="true" className="mt-[0.7em] h-1 w-1 shrink-0 rounded-full bg-brand" />
                    {b}
                  </li>
                ))}
              </ul>
              <div className="mt-4">
                <TagList tags={role.tags} />
              </div>
            </>
          ),
        }))}
      />
      <p className={`${readable} mt-4 text-small text-fg-muted md:pl-[11.5rem]`}>{earlierCareer}</p>
    </section>
  );
}

export function Skills() {
  return (
    <section aria-labelledby="skills" className={section}>
      <SectionHeading id="skills" eyebrow="03 · Skills" title="Tools I build with" />
      <dl className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {skills.map((g) => (
          <div key={g.group} className="rounded-2xl border border-line bg-gradient-to-br from-card/80 to-card/40 p-5">
            <dt className="font-mono text-label uppercase text-fg-muted">{g.group}</dt>
            <dd className="mt-3">
              <ul className="flex flex-wrap gap-2">
                {g.items.map((it) => (
                  <li key={it.name} className="rounded-full border border-line px-3 py-1 text-small text-fg">
                    {it.name}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function Writing() {
  // Hidden until at least one post is published (no "coming soon" sections).
  if (posts.length === 0) return null;
  return (
    <section aria-labelledby="writing" className={section}>
      <SectionHeading id="writing" eyebrow="04 · Writing" title="Notes from production" action={<TextLink href="/writing">All posts →</TextLink>} />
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
      <SectionHeading id="about" eyebrow="05 · About" title="From the front desk to hotel software" />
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

    </section>
  );
}

export function Contact() {
  return (
    <section aria-labelledby="contact" className={section}>
      <SectionHeading id="contact" eyebrow="06 · Contact" title="Let's talk" />
      <ContactSection />
    </section>
  );
}
