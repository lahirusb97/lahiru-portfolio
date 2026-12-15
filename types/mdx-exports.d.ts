// Named exports our MDX content files provide (merged with @types/mdx's "*.mdx" module).
declare module "*.mdx" {
  /** Posts in content/writing/ */
  export const metadata: import("@/content/posts").PostMeta;
  /** Case studies in content/work/ */
  export const facts: { role: string; timeline: string };
}
