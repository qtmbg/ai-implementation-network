import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { programs } from "@/content/programs";
import { posts } from "@/content/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticPages = ["", "/programs", "/pricing", "/blog", "/about", "/contact"].map((p) => ({
    url: `${site.url}${p}`, lastModified: now,
  }));
  const programPages = programs.map((p) => ({ url: `${site.url}/programs/${p.slug}`, lastModified: now }));
  const postPages = posts.map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: new Date(p.date) }));
  return [...staticPages, ...programPages, ...postPages];
}
