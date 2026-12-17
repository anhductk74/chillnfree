import { notFound } from "next/navigation";
import { createSupabaseServerClient } from "./server";
import type { Chapter, Story } from "../types";
import { getStoryCoverPublicUrl } from "../storage/story-cover-url";

function publicStoryCoverUrl(
  supabase: Awaited<ReturnType<typeof createSupabaseServerClient>>,
  value: string | null,
) {
  return getStoryCoverPublicUrl(
    value,
    (imagePath) =>
      supabase.storage.from("story-covers").getPublicUrl(imagePath).data.publicUrl,
  );
}

export async function getPublishedStories(limit = 20): Promise<Story[]> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("stories")
    .select("*")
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
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("stories")
    .select("*")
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
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("stories")
    .select("*")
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
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("chapters")
    .select("id, story_id, chapter_number, title, slug, content, status, published_at")
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();

  if (error) throw error;
  return (data as Chapter | null) ?? null;
}

export async function getPublishedChapters(
  storyId: string,
): Promise<Chapter[]> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("chapters")
    .select("id, story_id, chapter_number, title, slug, content, status, published_at")
    .eq("story_id", storyId)
    .eq("status", "published")
    .order("chapter_number", { ascending: true });

  if (error) throw error;
  return (data ?? []) as Chapter[];
}

export async function getAllPublishedChapters(limit = 1000): Promise<Chapter[]> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("chapters")
    .select("id, story_id, chapter_number, title, slug, content, status, published_at, updated_at")
    .eq("status", "published")
    .not("slug", "is", null)
    .order("chapter_number", { ascending: true })
    .limit(limit);

  if (error) throw error;
  return (data ?? []).filter((chapter) =>
    typeof chapter.slug === "string" &&
    chapter.slug.trim().length > 0 &&
    typeof chapter.content === "string" &&
    chapter.content.replace(/<[^>]*>/g, "").trim().length > 0,
  ) as Chapter[];
}
