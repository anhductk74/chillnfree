import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { ChapterReader } from "@/components/reader/ChapterReader";
import {
  getPublishedChapterById,
  getPublishedChapterSummaries,
  getRelatedPublishedStories,
  getStoryBySlug,
} from "@/lib/supabase/data";

export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; chapter: string }>;
}): Promise<Metadata> {
  const { slug, chapter } = await params;
  const story = await getStoryBySlug(slug);
  const chapters = await getPublishedChapterSummaries(story.id);
  const current = chapters.find(
    (item) => item.chapter_number === Number(chapter),
  );
  if (!current) return {};
  const description = `Read Chapter ${current.chapter_number}: ${current.title} from ${story.title}.`;
  const image = story.cover_image_url
    ? [{ url: story.cover_image_url, alt: story.title }]
    : undefined;
  const url = current.slug?.trim()
    ? `/stories/${current.slug}`
    : `/stories/${story.slug}/${current.chapter_number}`;
  const title = current.title;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "article",
      siteName: "ChillNFreeStory",
      title,
      description,
      url,
      images: image,
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title,
      description,
      images: story.cover_image_url ? [story.cover_image_url] : undefined,
    },
  };
}

export default async function ChapterPage({
  params,
}: {
  params: Promise<{ slug: string; chapter: string }>;
}) {
  const { slug, chapter } = await params;
  const story = await getStoryBySlug(slug);
  const chapters = await getPublishedChapterSummaries(story.id);
  const chapterNumber = Number(chapter);
  if (!Number.isInteger(chapterNumber)) notFound();

  const index = chapters.findIndex(
    (item) => item.chapter_number === chapterNumber,
  );
  if (index === -1) notFound();

  const summary = chapters[index];
  if (summary.slug?.trim()) {
    permanentRedirect(`/stories/${summary.slug}`);
  }

  const [fullChapter, relatedStories] = await Promise.all([
    getPublishedChapterById(summary.id),
    getRelatedPublishedStories(story.id, 3),
  ]);
  if (!fullChapter) notFound();

  return (
    <ChapterReader
      story={story}
      chapter={fullChapter}
      previousChapter={chapters[index - 1] ?? null}
      nextChapter={chapters[index + 1] ?? null}
      totalChapterCount={chapters.length}
      relatedStories={relatedStories}
    />
  );
}
