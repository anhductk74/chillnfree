import type { MetadataRoute } from "next";
import {
  getAllPublishedChapters,
  getPublishedStories,
} from "@/lib/supabase/data";
import { absoluteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [stories, chapters] = await Promise.all([
    getPublishedStories(1000),
    getAllPublishedChapters(1000),
  ]);

  const publishedStories = stories.filter((story) => story.slug?.trim());
  const publishedStoryIds = new Set(publishedStories.map((story) => story.id));

  const validChapters = chapters.filter((chapter) =>
    publishedStoryIds.has(chapter.story_id),
  );
  const storyIdsWithChapters = new Set(
    validChapters.map((chapter) => chapter.story_id),
  );

  const staticPages = [
    "",
    "/discover",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms-of-service",
    "/copyright",
  ];

  const seenUrls = new Set<string>();
  const entries: MetadataRoute.Sitemap = [];

  function pushEntry(entry: MetadataRoute.Sitemap[number]) {
    if (seenUrls.has(entry.url)) return;
    seenUrls.add(entry.url);
    entries.push(entry);
  }

  for (const path of staticPages) {
    pushEntry({
      url: absoluteUrl(path || "/"),
      changeFrequency: path === "" || path === "/discover" ? "daily" : "monthly",
      priority: path === "" ? 1 : path === "/discover" ? 0.9 : 0.4,
    });
  }

  // Only list stories that have at least one published chapter with content
  // to avoid submitting empty/thin story pages for indexing.
  for (const story of publishedStories) {
    if (!storyIdsWithChapters.has(story.id)) continue;
    pushEntry({
      url: absoluteUrl(`/stories/${story.slug}`),
      lastModified: story.updated_at ? new Date(story.updated_at) : undefined,
      changeFrequency: "weekly",
      priority: 0.8,
    });
  }

  for (const chapter of validChapters) {
    pushEntry({
      url: absoluteUrl(`/stories/${chapter.slug}`),
      lastModified: chapter.updated_at
        ? new Date(chapter.updated_at)
        : chapter.published_at
          ? new Date(chapter.published_at)
          : undefined,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  return entries;
}
