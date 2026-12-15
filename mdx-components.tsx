import type { MDXComponents } from "mdx/types";
import Image from "next/image";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { postSlugs } from "@/content/posts";

const isDev = process.env.NODE_ENV !== "production";

/** Missing content. Visible in `next dev` only, so no "coming soon" text ever ships. */
function Todo({ children }: { children: ReactNode }) {
  if (!isDev) return null;
  return (
    <div className="rounded-lg border border-dashed border-brand/60 px-4 py-3 font-mono text-small text-brand-text">
      TODO: {children}
    </div>
  );
}

/** A case-study section that is hidden in production until it has content. */
function Pending({ children }: { children: ReactNode }) {
  return isDev ? <div className="opacity-60">{children}</div> : null;
}

function Figure({ src, alt, caption, width = 1600, height = 1000 }: { src: string; alt: string; caption?: string; width?: number; height?: number }) {
  return (
    <figure className="my-8">
      <Image src={src} alt={alt} width={width} height={height} sizes="(min-width: 1024px) 768px, 100vw" className="h-auto w-full rounded-lg border border-line" />
      {caption && <figcaption className="mt-2 text-small text-fg-muted">{caption}</figcaption>}
    </figure>
  );
}

function Video({ src, poster, label, caption }: { src: string; poster: string; label: string; caption?: string }) {
  return (
    <figure className="my-8">
      <video
        controls
        playsInline
        preload="none"
        poster={poster}
        aria-label={label}
        className="aspect-video w-full rounded-lg border border-line bg-card"
      >
        <source src={src} type="video/mp4" />
      </video>
      {caption && <figcaption className="mt-2 text-small text-fg-muted">{caption}</figcaption>}
    </figure>
  );
}

/** "Chose X over Y because…" trade-off block. */
function Decision({ chose, over, children }: { chose: string; over: string; children: ReactNode }) {
  return (
    <div className="rounded-xl border border-line bg-card p-5">
      <p className="text-small">
        <span className="font-semibold text-brand-text">Chose:</span> {chose}
        {" "}<span className="text-fg-muted">over</span>{" "}
        <span className="text-fg-muted">{over}</span>
      </p>
      <div className="mt-2 text-body">{children}</div>
    </div>
  );
}

/** Internal links to unpublished posts render as plain text, so drafts never cause a 404. */
function A({ href = "", children, ...rest }: ComponentProps<"a">) {
  const post = href.match(/^\/writing\/([^/#?]+)/)?.[1];
  if (post && !postSlugs.includes(post)) return <>{children}</>;
  if (href.startsWith("/")) return <Link href={href}>{children}</Link>;
  if (!/^https?:/.test(href)) return <a href={href} {...rest}>{children}</a>;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
    </a>
  );
}

const components: MDXComponents = { a: A, Todo, Pending, Figure, Video, Decision };

export function useMDXComponents(): MDXComponents {
  return components;
}
