import type { Metadata } from "next";
import Link from "next/link";
import { posts, formatDate } from "@/content/posts";
import { Eyebrow } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Writing",
  description: "Notes from building and running hotel, clinic and restaurant software: integrations, domain modelling and architecture.",
  alternates: { canonical: "/writing" },
};

export default function WritingIndex() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
      <Eyebrow>Writing</Eyebrow>
      <h1 className="mt-3 text-h1">Notes from production</h1>

      {posts.length === 0 ? (
        <p className="mt-8 text-fg-muted">No posts published yet.</p>
      ) : (
        <ul className="mt-10 divide-y divide-line">
          {posts.map((post) => (
            <li key={post.slug} className="py-6">
              <time dateTime={post.date} className="font-mono text-small text-fg-muted">
                {formatDate(post.date)}
              </time>
              <h2 className="mt-2 text-h3">
                <Link href={`/writing/${post.slug}`} className="hover:text-brand-text">
                  {post.title}
                </Link>
                {post.draft && <span className="ml-2 align-middle font-mono text-label font-normal uppercase tracking-[0.14em] text-fg-muted">draft · dev only</span>}
              </h2>
              <p className="mt-2 max-w-[60ch] text-fg-muted">{post.summary}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
