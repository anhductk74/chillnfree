import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { ChapterReader } from "@/components/reader/ChapterReader";
import {
  findPublishedStoryBySlug,
  getPublishedChapterBySlug,
  getPublishedChapters,
  getPublishedStoryById,
} from "@/lib/supabase/data";

export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const story = await findPublishedStoryBySlug(slug);
  if (story) {
    return {
      title: story.title,
      description: story.description?.trim()
        ? story.description
        : `Read ${story.title} chapter by chapter on ChillNFreeStory.`,
      alternates: {
        canonical: `/stories/${story.slug}`,
      },
      openGraph: {
        type: "article",
        title: story.title,
        description: story.description,
        images: story.cover_image_url ? [story.cover_image_url] : undefined,
      },
    };
  }

  const chapter = await getPublishedChapterBySlug(slug);
  if (!chapter) return {};
  const chapterStory = await getPublishedStoryById(chapter.story_id);
  if (!chapterStory) return {};
  const title = chapter.title;
  const description = `Read Part ${chapter.chapter_number}: ${chapter.title} from ${chapterStory.title}.`;
  const image = chapterStory.cover_image_url
    ? [{ url: chapterStory.cover_image_url, alt: chapterStory.title }]
    : undefined;

  return {
    title,
    description,
    alternates: {
      canonical: `/stories/${chapter.slug}`,
    },
    openGraph: {
      type: "article",
      siteName: "ChillNFreeStory",
      title,
      description,
      url: `/stories/${chapter.slug}`,
      images: image,
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title,
      description,
      images: chapterStory.cover_image_url
        ? [chapterStory.cover_image_url]
        : undefined,
    },
  };
}

export default async function StoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const story = await findPublishedStoryBySlug(slug);
  if (!story) {
    const chapter = await getPublishedChapterBySlug(slug);
    if (!chapter) notFound();
    const chapterStory = await getPublishedStoryById(chapter.story_id);
    if (!chapterStory) notFound();
    const chapters = await getPublishedChapters(chapterStory.id);
    const index = chapters.findIndex((item) => item.id === chapter.id);
    if (index === -1) notFound();

    return (
      <ChapterReader
        story={chapterStory}
        chapter={chapters[index]}
        previousChapter={chapters[index - 1] ?? null}
        nextChapter={chapters[index + 1] ?? null}
        totalChapterCount={chapters.length}
      />
    );
  }

  const chapters = await getPublishedChapters(story.id);
  const firstChapter = chapters[0];

  return (
    <Container className="py-10 md:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: story.title,
          description: story.description?.trim() || undefined,
          url: `/stories/${story.slug}`,
          image: story.cover_image_url || undefined,
          author: story.author_name?.trim()
            ? { "@type": "Person", name: story.author_name }
            : undefined,
          datePublished: story.published_at || undefined,
          dateModified: story.updated_at || undefined,
        }).replace(/</g, "\\u003c") }}
      />
      <div className="grid gap-8 md:grid-cols-[220px_1fr] lg:grid-cols-[260px_1fr]">
        {story.cover_image_url && (
          <div className="relative aspect-[2/3] overflow-hidden rounded-lg border border-border">
            <Image src={story.cover_image_url} alt={`Cover for ${story.title}`} fill sizes="260px" className="object-cover" />
          </div>
        )}
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">Story</p>
          <h1 className="mt-3 font-heading text-4xl font-semibold md:text-5xl">{story.title}</h1>
          {story.author_name.trim() && (
            <p className="mt-3 text-sm text-muted">By {story.author_name}</p>
          )}
          {story.description?.trim() ? (
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">{story.description}</p>
          ) : (
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
              Browse the chapters below to begin reading {story.title}.
            </p>
          )}
          {firstChapter && (
            <Link
              href={`/stories/${firstChapter.slug}`}
              className="mt-7 inline-flex h-12 items-center rounded-md bg-primary px-6 font-semibold text-white hover:opacity-90"
            >
              Start Reading
            </Link>
          )}
        </div>
      </div>

      <section className="mt-12">
        <h2 className="font-heading text-3xl font-semibold">Chapters</h2>
        {chapters.length === 0 ? (
          <p className="mt-5 border border-border px-5 py-8 text-muted">No published chapters are available yet.</p>
        ) : (
          <ol className="mt-5 divide-y divide-border border-y border-border">
            {chapters.map((chapter) => (
              <li key={chapter.id}>
                <Link
                  href={`/stories/${chapter.slug}`}
                  className="flex items-center justify-between gap-4 py-5 hover:text-accent"
                >
                  <span>
                    <span className="text-xs font-semibold uppercase tracking-wide text-muted">
                      Chapter {chapter.chapter_number}
                    </span>
                    <span className="mt-1 block font-heading text-xl">{chapter.title}</span>
                  </span>
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ol>
        )}
      </section>
    </Container>
  );
}
