import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  external?: boolean;
};

export function ButtonLink({ href, children, variant = "primary", external }: ButtonLinkProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-md px-5 py-2.5 text-small font-semibold transition-colors";
  const styles =
    variant === "primary"
      ? "bg-brand text-on-brand hover:brightness-110"
      : "border border-line bg-card text-fg hover:border-brand";
  const className = `${base} ${styles}`;

  if (external || href.startsWith("http") || href.startsWith("mailto:")) {
    return (
      <a href={href} className={className} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <li className="rounded-full border border-line px-3 py-1 font-mono text-label tracking-normal text-brand-text">{children}</li>
  );
}

export function TagList({ tags, label = "Tech stack" }: { tags: readonly string[]; label?: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {tags.map((t) => (
        <Tag key={t}>{t}</Tag>
      ))}
    </ul>
  );
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  action,
}: {
  id: string;
  eyebrow: string;
  title: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-12 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 id={id} className="mt-3 max-w-[18ch] text-h2">
          {title}
        </h2>
      </div>
      {action}
    </div>
  );
}

/** Small uppercase mono label above headings ("01 · Work"). */
export function Eyebrow({ children, as: Tag = "p" }: { children: ReactNode; as?: "p" | "span" | "dt" }) {
  return <Tag className="font-mono text-label uppercase text-brand-text">{children}</Tag>;
}

export function TextLink(props: ComponentProps<typeof Link>) {
  return (
    <Link
      {...props}
      className={`text-small font-medium text-brand-text underline-offset-4 hover:underline ${props.className ?? ""}`}
    />
  );
}
