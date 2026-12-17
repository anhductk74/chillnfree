import type { MetadataRoute } from "next";
import {
  getAllPublishedChapters,
  getPublishedStories,
} from "@/lib/supabase/data";

const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.chillnfree.blog",
);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const stories = await getPublishedStories(1000);
  const chapters = await getAllPublishedChapters(1000);
  const staticPages = [
    "",
    "/discover",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms-of-service",
    "/copyright",
  ];

  return [
    ...staticPages.map((path) => ({
      url: new URL(path, siteUrl).toString(),
    })),
    ...stories
      .filter((story) => story.slug?.trim())
      .map((story) => ({
        url: new URL(`/stories/${story.slug}`, siteUrl).toString(),
        lastModified: story.updated_at ? new Date(story.updated_at) : undefined,
      })),
    ...chapters.map((chapter) => ({
      url: new URL(`/stories/${chapter.slug}`, siteUrl).toString(),
      lastModified:
        chapter.updated_at
          ? new Date(chapter.updated_at)
          : chapter.published_at
            ? new Date(chapter.published_at)
            : undefined,
    })),
  ];
}
