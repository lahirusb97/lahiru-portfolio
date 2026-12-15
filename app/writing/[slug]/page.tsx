import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, postSlugs, formatDate } from "@/content/posts";
import { TagList } from "@/components/ui/primitives";

export const dynamicParams = false;

export function generateStaticParams() {
  // In production, drafts are filtered out of postSlugs, so their pages are not built.
  return postSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata(props: PageProps<"/writing/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: `/writing/${slug}` },
    openGraph: { type: "article", publishedTime: post.date, title: post.title, description: post.summary },
  };
}

export default async function PostPage(props: PageProps<"/writing/[slug]">) {
  const { slug } = await props.params;
  const post = getPost(slug);
  if (!post) notFound();

  const { default: Content } = (await import(`@/content/writing/${slug}.mdx`)) as { default: React.ComponentType };

  return (
    <article className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
      <Link href="/writing" className="text-small text-fg-muted hover:text-fg">
        ← All writing
      </Link>
      <header className="mt-8">
        <time dateTime={post.date} className="font-mono text-small text-fg-muted">
          {formatDate(post.date)}
        </time>
        <h1 className="mt-3 text-h2">{post.title}</h1>
        <div className="mt-4">
          <TagList tags={post.tags} label="Topics" />
        </div>
      </header>
      <div className="prose mt-12">
        <Content />
      </div>
    </article>
  );
}
