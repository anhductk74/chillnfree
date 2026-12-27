import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookOpen, Calendar, ChevronRight, Clock } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ChapterReader } from "@/components/reader/ChapterReader";
import {
  findPublishedStoryBySlug,
  getPublishedChapterBySlug,
  getPublishedChapters,
  getPublishedStoryById,
  getRelatedPublishedStories,
} from "@/lib/supabase/data";
import {
  absoluteUrl,
  buildExcerpt,
  countWords,
  estimateReadingMinutes,
  formatDisplayDate,
  SITE_NAME,
  stripHtml,
} from "@/lib/site";

export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const story = await findPublishedStoryBySlug(slug);
  if (story) {
    const chapters = await getPublishedChapters(story.id);
    const description = story.description?.trim()
      ? buildExcerpt(story.description, 160)
      : `Read ${story.title} chapter by chapter on ${SITE_NAME}.`;
    return {
      title: story.title,
      description,
      alternates: {
        canonical: `/stories/${story.slug}`,
      },
      robots:
        chapters.length === 0
          ? { index: false, follow: true }
          : { index: true, follow: true },
      openGraph: {
        type: "article",
        title: story.title,
        description,
        url: `/stories/${story.slug}`,
        images: story.cover_image_url ? [story.cover_image_url] : undefined,
      },
      twitter: {
        card: story.cover_image_url ? "summary_large_image" : "summary",
        title: story.title,
        description,
        images: story.cover_image_url ? [story.cover_image_url] : undefined,
      },
    };
  }

  const chapter = await getPublishedChapterBySlug(slug);
  if (!chapter) return {};
  const chapterStory = await getPublishedStoryById(chapter.story_id);
  if (!chapterStory) return {};

  const title = `${chapter.title} — ${chapterStory.title}`;
  const excerpt = buildExcerpt(stripHtml(chapter.content), 155);
  const description = excerpt
    ? `Chapter ${chapter.chapter_number} of ${chapterStory.title}: ${excerpt}`
    : `Read Chapter ${chapter.chapter_number}: ${chapter.title} from ${chapterStory.title} on ${SITE_NAME}.`;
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
      siteName: SITE_NAME,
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
    const [chapters, relatedStories] = await Promise.all([
      getPublishedChapters(chapterStory.id),
      getRelatedPublishedStories(chapterStory.id, 3),
    ]);
    const index = chapters.findIndex((item) => item.id === chapter.id);
    if (index === -1) notFound();

    const currentChapter = chapters[index];
    const wordCount = countWords(currentChapter.content);

    const chapterJsonLd = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: absoluteUrl("/"),
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Discover",
              item: absoluteUrl("/discover"),
            },
            {
              "@type": "ListItem",
              position: 3,
              name: chapterStory.title,
              item: absoluteUrl(`/stories/${chapterStory.slug}`),
            },
            {
              "@type": "ListItem",
              position: 4,
              name: `Chapter ${currentChapter.chapter_number}: ${currentChapter.title}`,
              item: absoluteUrl(`/stories/${currentChapter.slug}`),
            },
          ],
        },
        {
          "@type": "Article",
          headline: `Chapter ${currentChapter.chapter_number}: ${currentChapter.title}`,
          url: absoluteUrl(`/stories/${currentChapter.slug}`),
          wordCount: wordCount > 0 ? wordCount : undefined,
          image: chapterStory.cover_image_url || undefined,
          author: chapterStory.author_name?.trim()
            ? { "@type": "Person", name: chapterStory.author_name }
            : undefined,
          publisher: {
            "@type": "Organization",
            name: SITE_NAME,
            url: absoluteUrl("/"),
          },
          isPartOf: {
            "@type": "CreativeWorkSeries",
            name: chapterStory.title,
            url: absoluteUrl(`/stories/${chapterStory.slug}`),
          },
          datePublished: currentChapter.published_at || undefined,
          dateModified:
            currentChapter.updated_at ||
            currentChapter.published_at ||
            undefined,
          inLanguage: "en",
        },
      ],
    };

    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(chapterJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <ChapterReader
          story={chapterStory}
          chapter={currentChapter}
          previousChapter={chapters[index - 1] ?? null}
          nextChapter={chapters[index + 1] ?? null}
          totalChapterCount={chapters.length}
          relatedStories={relatedStories}
        />
      </>
    );
  }

  const [chapters, relatedStories] = await Promise.all([
    getPublishedChapters(story.id),
    getRelatedPublishedStories(story.id, 4),
  ]);

  const firstChapter = chapters[0];
  const latestChapter = chapters[chapters.length - 1];
  const totalWords = chapters.reduce(
    (sum, chapter) => sum + countWords(chapter.content),
    0,
  );
  const totalMinutes = estimateReadingMinutes(totalWords);
  const updatedDateLabel = formatDisplayDate(
    latestChapter?.updated_at ??
      latestChapter?.published_at ??
      story.updated_at ??
      story.published_at,
  );

  const storyJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: absoluteUrl("/"),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Discover",
            item: absoluteUrl("/discover"),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: story.title,
            item: absoluteUrl(`/stories/${story.slug}`),
          },
        ],
      },
      {
        "@type": "CreativeWorkSeries",
        name: story.title,
        description: story.description?.trim() || undefined,
        url: absoluteUrl(`/stories/${story.slug}`),
        image: story.cover_image_url || undefined,
        author: story.author_name?.trim()
          ? { "@type": "Person", name: story.author_name }
          : undefined,
        publisher: {
          "@type": "Organization",
          name: SITE_NAME,
          url: absoluteUrl("/"),
        },
        datePublished: story.published_at || undefined,
        dateModified: story.updated_at || undefined,
        inLanguage: "en",
      },
    ],
  };

  return (
    <Container className="py-10 md:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(storyJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <nav
        aria-label="Breadcrumb"
        className="mb-8 flex flex-wrap items-center gap-1 text-xs text-muted"
      >
        <Link href="/" className="hover:text-foreground">
          Home
        </Link>
        <ChevronRight size={13} aria-hidden="true" />
        <Link href="/discover" className="hover:text-foreground">
          Discover
        </Link>
        <ChevronRight size={13} aria-hidden="true" />
        <span className="text-foreground">{story.title}</span>
      </nav>

      <div className="grid gap-8 md:grid-cols-[220px_1fr] lg:grid-cols-[260px_1fr]">
        {story.cover_image_url && (
          <div className="relative aspect-[2/3] overflow-hidden rounded-lg border border-border bg-background-secondary">
            <Image
              src={story.cover_image_url}
              alt={`Cover for ${story.title}`}
              fill
              sizes="260px"
              className="object-cover"
            />
          </div>
        )}
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
            Serialized Story
          </p>
          <h1 className="mt-3 font-heading text-4xl font-semibold md:text-5xl">
            {story.title}
          </h1>
          {story.author_name.trim() && (
            <p className="mt-3 text-sm text-muted">
              By <span className="font-medium text-foreground">{story.author_name}</span>
            </p>
          )}

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-border py-3 text-xs font-medium text-muted">
            <span className="inline-flex items-center gap-1.5">
              <BookOpen size={14} aria-hidden="true" />
              {chapters.length} {chapters.length === 1 ? "chapter" : "chapters"}
            </span>
            {totalMinutes > 0 && (
              <span className="inline-flex items-center gap-1.5">
                <Clock size={14} aria-hidden="true" />~{totalMinutes} min total
                read ({totalWords.toLocaleString("en-US")} words)
              </span>
            )}
            {updatedDateLabel && (
              <span className="inline-flex items-center gap-1.5">
                <Calendar size={14} aria-hidden="true" />
                Updated {updatedDateLabel}
              </span>
            )}
          </div>

          {story.description?.trim() ? (
            <p className="mt-6 max-w-2xl whitespace-pre-line text-lg leading-8 text-muted">
              {story.description}
            </p>
          ) : (
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
              Start reading {story.title} from Chapter 1 or select any published
              chapter from the index below.
            </p>
          )}

          <div className="mt-7 flex flex-wrap gap-3">
            {firstChapter && (
              <Link
                href={`/stories/${firstChapter.slug}`}
                className="inline-flex h-12 items-center rounded-md bg-primary px-6 font-semibold text-white hover:opacity-90"
              >
                Start Reading
              </Link>
            )}
            {latestChapter && chapters.length > 1 && (
              <Link
                href={`/stories/${latestChapter.slug}`}
                className="inline-flex h-12 items-center rounded-md border border-border px-6 font-semibold hover:border-accent hover:text-accent"
              >
                Latest: Ch. {latestChapter.chapter_number}
              </Link>
            )}
          </div>
        </div>
      </div>

      <section className="mt-12">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-heading text-3xl font-semibold">Chapters</h2>
          {chapters.length > 0 && (
            <span className="text-sm text-muted">
              {chapters.length} published
            </span>
          )}
        </div>
        {chapters.length === 0 ? (
          <p className="mt-5 rounded-lg border border-border bg-background-secondary px-5 py-8 text-muted">
            No published chapters are available yet. Please check back soon or{" "}
            <Link href="/discover" className="underline underline-offset-4 hover:text-foreground">
              explore other stories
            </Link>
            .
          </p>
        ) : (
          <ol className="mt-5 divide-y divide-border border-y border-border">
            {chapters.map((chapter) => {
              const chapterWords = countWords(chapter.content);
              const chapterMinutes = estimateReadingMinutes(chapterWords);
              const chapterDate = formatDisplayDate(chapter.published_at);
              return (
                <li key={chapter.id}>
                  <Link
                    href={`/stories/${chapter.slug}`}
                    className="flex items-center justify-between gap-4 py-5 transition-colors hover:text-accent"
                  >
                    <span className="min-w-0">
                      <span className="text-xs font-semibold uppercase tracking-wide text-muted">
                        Chapter {chapter.chapter_number}
                      </span>
                      <span className="mt-1 block font-heading text-xl">
                        {chapter.title}
                      </span>
                      <span className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
                        {chapterMinutes > 0 && (
                          <span>{chapterMinutes} min read</span>
                        )}
                        {chapterDate && <span>{chapterDate}</span>}
                      </span>
                    </span>
                    <span aria-hidden="true" className="shrink-0">
                      →
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        )}
      </section>

      {relatedStories.length > 0 && (
        <section className="mt-14 border-t border-border pt-10">
          <div className="mb-6 flex items-end justify-between gap-4">
            <h2 className="font-heading text-3xl font-semibold">
              More stories to read
            </h2>
            <Link
              href="/discover"
              className="text-sm font-semibold text-primary hover:text-accent"
            >
              Browse library
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relatedStories.map((item) => (
              <article key={item.id} className="group">
                <Link href={`/stories/${item.slug}`} className="block">
                  {item.cover_image_url ? (
                    <div className="relative aspect-[2/3] overflow-hidden rounded-lg border border-border bg-background-secondary">
                      <Image
                        src={item.cover_image_url}
                        alt={`Cover for ${item.title}`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                  ) : (
                    <div className="aspect-[2/3] rounded-lg border border-border bg-background-secondary" />
                  )}
                  <h3 className="mt-3 font-heading text-lg font-semibold leading-snug group-hover:text-accent">
                    {item.title}
                  </h3>
                  {item.author_name.trim() && (
                    <p className="mt-1 text-xs text-muted">
                      By {item.author_name}
                    </p>
                  )}
                </Link>
              </article>
            ))}
          </div>
        </section>
      )}
    </Container>
  );
}
