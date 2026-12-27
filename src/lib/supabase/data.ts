import { cacheLife, cacheTag } from "next/cache";
import { notFound } from "next/navigation";
import { createSupabaseServerClient } from "./server";
import type { Chapter, ChapterSummary, Story } from "../types";
import { getStoryCoverPublicUrl } from "../storage/story-cover-url";

const STORY_FIELDS = "*";
const CHAPTER_SUMMARY_FIELDS =
  "id, story_id, chapter_number, title, slug, status, published_at, updated_at";
const CHAPTER_FULL_FIELDS =
  "id, story_id, chapter_number, title, slug, content, status, published_at, updated_at";

function publicStoryCoverUrl(
  supabase: ReturnType<typeof createSupabaseServerClient>,
  value: string | null,
) {
  return getStoryCoverPublicUrl(
    value,
    (imagePath) =>
      supabase.storage.from("story-covers").getPublicUrl(imagePath).data
        .publicUrl,
  );
}

export async function getPublishedStories(limit = 20): Promise<Story[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("stories");

  const supabase = createSupabaseServerClient();
  const { data, error } = await supabase
    .from("stories")
    .select(STORY_FIELDS)
    .eq("status", "published")
    .order("published_at", { ascending: false })
    .limit(limit);

  if (error) throw error;
  return (data ?? []).map((story) => ({
    ...story,
    cover_image_url: publicStoryCoverUrl(supabase, story.cover_image_url),
  })) as Story[];
}

export async function getStoryBySlug(slug: string): Promise<Story> {
  const story = await findPublishedStoryBySlug(slug);
  if (!story) notFound();
  return story;
}

export async function findPublishedStoryBySlug(
  slug: string,
): Promise<Story | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("stories", `story:${slug}`);

  const supabase = createSupabaseServerClient();
  const { data, error } = await supabase
    .from("stories")
    .select(STORY_FIELDS)
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();

  if (error) throw error;
  if (!data) return null;
  return {
    ...data,
    cover_image_url: publicStoryCoverUrl(supabase, data.cover_image_url),
  } as Story;
}

export async function getPublishedStoryById(id: string): Promise<Story | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("stories", `story-id:${id}`);

  const supabase = createSupabaseServerClient();
  const { data, error } = await supabase
    .from("stories")
    .select(STORY_FIELDS)
    .eq("id", id)
    .eq("status", "published")
    .maybeSingle();

  if (error) throw error;
  if (!data) return null;
  return {
    ...data,
    cover_image_url: publicStoryCoverUrl(supabase, data.cover_image_url),
  } as Story;
}

export async function getPublishedChapterBySlug(
  slug: string,
): Promise<Chapter | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("chapters", `chapter:${slug}`);

  const supabase = createSupabaseServerClient();
  const { data, error } = await supabase
    .from("chapters")
    .select(CHAPTER_FULL_FIELDS)
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();

  if (error) throw error;
  return (data as Chapter | null) ?? null;
}

export async function getPublishedChapterById(
  id: string,
): Promise<Chapter | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("chapters", `chapter-id:${id}`);

  const supabase = createSupabaseServerClient();
  const { data, error } = await supabase
    .from("chapters")
    .select(CHAPTER_FULL_FIELDS)
    .eq("id", id)
    .eq("status", "published")
    .maybeSingle();

  if (error) throw error;
  return (data as Chapter | null) ?? null;
}

/**
 * Lightweight chapter list WITHOUT the large HTML `content` column.
 * Use this for tables of contents, prev/next navigation, counts, and redirects.
 */
export async function getPublishedChapterSummaries(
  storyId: string,
): Promise<ChapterSummary[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("chapters", `story-chapters:${storyId}`);

  const supabase = createSupabaseServerClient();
  const { data, error } = await supabase
    .from("chapters")
    .select(CHAPTER_SUMMARY_FIELDS)
    .eq("story_id", storyId)
    .eq("status", "published")
    .order("chapter_number", { ascending: true });

  if (error) throw error;
  return (data ?? []) as ChapterSummary[];
}

export async function getPublishedChapters(
  storyId: string,
): Promise<Chapter[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("chapters", `story-chapters:${storyId}`);

  const supabase = createSupabaseServerClient();
  const { data, error } = await supabase
    .from("chapters")
    .select(CHAPTER_FULL_FIELDS)
    .eq("story_id", storyId)
    .eq("status", "published")
    .order("chapter_number", { ascending: true });

  if (error) throw error;
  return (data ?? []) as Chapter[];
}

export type ResolvedStoryRoute =
  | { kind: "story"; story: Story; chapters: ChapterSummary[] }
  | {
      kind: "chapter";
      story: Story;
      chapter: Chapter;
      chapters: ChapterSummary[];
      index: number;
    }
  | null;

/**
 * Resolves `/stories/[slug]` in parallel and shares the cached result between
 * `generateMetadata` and the page component so Supabase is never queried twice.
 */
export async function resolveStoryOrChapterBySlug(
  slug: string,
): Promise<ResolvedStoryRoute> {
  "use cache";
  cacheLife("minutes");
  cacheTag("stories", "chapters", `route:${slug}`);

  const [story, chapter] = await Promise.all([
    findPublishedStoryBySlug(slug),
    getPublishedChapterBySlug(slug),
  ]);

  if (story) {
    const chapters = await getPublishedChapterSummaries(story.id);
    return { kind: "story", story, chapters };
  }

  if (!chapter) return null;

  const [chapterStory, chapters] = await Promise.all([
    getPublishedStoryById(chapter.story_id),
    getPublishedChapterSummaries(chapter.story_id),
  ]);
  if (!chapterStory) return null;

  const index = chapters.findIndex((item) => item.id === chapter.id);
  if (index === -1) return null;

  return {
    kind: "chapter",
    story: chapterStory,
    chapter,
    chapters,
    index,
  };
}

export async function getAllPublishedChapters(limit = 1000): Promise<Chapter[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("chapters");

  const supabase = createSupabaseServerClient();
  const { data, error } = await supabase
    .from("chapters")
    .select(CHAPTER_FULL_FIELDS)
    .eq("status", "published")
    .not("slug", "is", null)
    .order("chapter_number", { ascending: true })
    .limit(limit);

  if (error) throw error;
  return (data ?? []).filter(
    (chapter) =>
      typeof chapter.slug === "string" &&
      chapter.slug.trim().length > 0 &&
      typeof chapter.content === "string" &&
      chapter.content.replace(/<[^>]*>/g, "").trim().length > 0,
  ) as Chapter[];
}

export async function getPublishedChapterCountsByStory(): Promise<
  Record<string, number>
> {
  "use cache";
  cacheLife("minutes");
  cacheTag("chapters");

  const supabase = createSupabaseServerClient();
  const { data, error } = await supabase
    .from("chapters")
    .select("story_id")
    .eq("status", "published")
    .not("slug", "is", null);

  if (error) throw error;
  const counts: Record<string, number> = {};
  for (const row of data ?? []) {
    if (typeof row.story_id === "string" && row.story_id) {
      counts[row.story_id] = (counts[row.story_id] ?? 0) + 1;
    }
  }
  return counts;
}

export type RecentChapterItem = {
  chapter: Chapter;
  story: Story;
};

export async function getRecentPublishedChapters(
  limit = 6,
): Promise<RecentChapterItem[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("stories", "chapters");

  const supabase = createSupabaseServerClient();
  const { data: chapterRows, error: chapterError } = await supabase
    .from("chapters")
    .select(CHAPTER_FULL_FIELDS)
    .eq("status", "published")
    .not("slug", "is", null)
    .order("published_at", { ascending: false })
    .limit(limit * 2);

  if (chapterError) throw chapterError;

  const validChapters = (chapterRows ?? []).filter(
    (chapter) =>
      typeof chapter.slug === "string" &&
      chapter.slug.trim().length > 0 &&
      typeof chapter.content === "string" &&
      chapter.content.replace(/<[^>]*>/g, "").trim().length > 0,
  ) as Chapter[];

  const storyIds = Array.from(new Set(validChapters.map((c) => c.story_id)));
  if (storyIds.length === 0) return [];

  const { data: storyRows, error: storyError } = await supabase
    .from("stories")
    .select(STORY_FIELDS)
    .eq("status", "published")
    .in("id", storyIds);

  if (storyError) throw storyError;

  const storyMap = new Map<string, Story>();
  for (const row of storyRows ?? []) {
    storyMap.set(row.id, {
      ...row,
      cover_image_url: publicStoryCoverUrl(supabase, row.cover_image_url),
    } as Story);
  }

  const items: RecentChapterItem[] = [];
  for (const chapter of validChapters) {
    const story = storyMap.get(chapter.story_id);
    if (!story) continue;
    items.push({ chapter, story });
    if (items.length >= limit) break;
  }

  return items;
}

export async function getRelatedPublishedStories(
  excludeStoryId: string,
  limit = 4,
): Promise<Story[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("stories");

  const supabase = createSupabaseServerClient();
  const { data, error } = await supabase
    .from("stories")
    .select(STORY_FIELDS)
    .eq("status", "published")
    .neq("id", excludeStoryId)
    .order("published_at", { ascending: false })
    .limit(limit);

  if (error) throw error;
  return (data ?? []).map((story) => ({
    ...story,
    cover_image_url: publicStoryCoverUrl(supabase, story.cover_image_url),
  })) as Story[];
}
