import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { caseStudySlugs } from "@/content/projects";
import { posts } from "@/content/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/work", "/writing"].map((path) => ({ url: `${site.url}${path}` }));
  const work = caseStudySlugs.map((slug) => ({ url: `${site.url}/work/${slug}` }));
  const writing = posts
    .filter((p) => !p.draft)
    .map((p) => ({ url: `${site.url}/writing/${p.slug}`, lastModified: p.date }));
  return [...pages, ...work, ...writing];
}
