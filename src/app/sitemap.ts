import type { MetadataRoute } from "next";
import { getPublishedStories } from "@/lib/supabase/data";

const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.chillnfree.blog",
);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const stories = await getPublishedStories(1000);
  const staticPages = [
    "",
    "/discover",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms-of-service",
  ];

  return [
    ...staticPages.map((path) => ({
      url: new URL(path, siteUrl).toString(),
    })),
    ...stories.map((story) => ({
      url: new URL(`/stories/${story.slug}`, siteUrl).toString(),
      lastModified: new Date(story.updated_at),
    })),
  ];
}
