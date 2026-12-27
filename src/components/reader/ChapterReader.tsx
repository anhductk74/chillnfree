"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronRight, Clock, FileText } from "lucide-react";
import type { Chapter, ChapterSummary, Story } from "@/lib/types";
import {
  countWords,
  estimateReadingMinutes,
  formatDisplayDate,
} from "@/lib/site";

type Props = {
  story: Story;
  chapter: Chapter;
  previousChapter: ChapterSummary | null;
  nextChapter: ChapterSummary | null;
  totalChapterCount?: number;
  relatedStories?: Story[];
};

export function ChapterReader({
  story,
  chapter,
  previousChapter,
  nextChapter,
  totalChapterCount,
  relatedStories = [],
}: Props) {
  const [fontSize, setFontSize] = useState(19);
  const [progress, setProgress] = useState(0);

  const wordCount = countWords(chapter.content);
  const readingMinutes = estimateReadingMinutes(wordCount);
  const publishedLabel = formatDisplayDate(chapter.published_at);

  useEffect(() => {
    const progressKey = `reading-progress:${story.slug}:${chapter.chapter_number}`;
    const savedProgress = Number(localStorage.getItem(progressKey) ?? 0);
    if (savedProgress > 0) {
      requestAnimationFrame(() => {
        window.scrollTo(
          0,
          (savedProgress / 100) *
            (document.documentElement.scrollHeight - window.innerHeight),
        );
      });
    }

    function updateProgress() {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const nextProgress =
        scrollable > 0
          ? Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100))
          : 100;
      setProgress(nextProgress);
      localStorage.setItem(progressKey, String(nextProgress));
    }

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateProgress);
  }, [story.slug, chapter.chapter_number]);

  return (
    <article>
      <div className="fixed left-0 right-0 top-16 z-40 h-1 bg-border">
        <div
          className="h-full bg-accent transition-[width]"
          style={{ width: `${progress}%` }}
        />
      </div>

      <header className="sticky top-16 z-30 border-b border-border bg-background/95 px-4 py-3 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-4">
          <Link href={`/stories/${story.slug}`} className="min-w-0">
            <span className="flex items-center gap-3">
              {story.cover_image_url && (
                <span className="relative h-12 w-8 shrink-0 overflow-hidden rounded border border-border">
                  <Image
                    src={story.cover_image_url}
                    alt=""
                    fill
                    sizes="32px"
                    className="object-cover"
                  />
                </span>
              )}
              <span className="min-w-0">
                <span className="block truncate text-sm font-semibold">
                  {story.title}
                </span>
                <span className="block truncate text-xs text-muted">
                  Chapter {chapter.chapter_number}: {chapter.title}
                </span>
              </span>
            </span>
          </Link>
          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={() => setFontSize((size) => Math.max(16, size - 1))}
              className="h-9 w-9 rounded-md border border-border hover:border-accent"
              aria-label="Decrease font size"
            >
              A−
            </button>
            <button
              type="button"
              onClick={() => setFontSize((size) => Math.min(24, size + 1))}
              className="h-9 w-9 rounded-md border border-border hover:border-accent"
              aria-label="Increase font size"
            >
              A+
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[720px] px-5 py-10 sm:px-8 md:py-14">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-1 text-xs text-muted"
        >
          <Link href="/" className="hover:text-foreground">
            Home
          </Link>
          <ChevronRight size={13} aria-hidden="true" />
          <Link href="/discover" className="hover:text-foreground">
            Discover
          </Link>
          <ChevronRight size={13} aria-hidden="true" />
          <Link
            href={`/stories/${story.slug}`}
            className="truncate max-w-[200px] hover:text-foreground"
          >
            {story.title}
          </Link>
          <ChevronRight size={13} aria-hidden="true" />
          <span className="text-foreground">
            Chapter {chapter.chapter_number}
          </span>
        </nav>

        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
          Chapter {chapter.chapter_number}
          {totalChapterCount ? ` of ${totalChapterCount}` : ""}
        </p>
        <h1 className="mt-3 font-heading text-3xl font-semibold md:text-4xl">
          {chapter.title}
        </h1>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-border pb-5 text-xs text-muted">
          {story.author_name.trim() && (
            <span>
              By{" "}
              <Link
                href={`/stories/${story.slug}`}
                className="font-medium text-foreground hover:text-accent"
              >
                {story.author_name}
              </Link>
            </span>
          )}
          {readingMinutes > 0 && (
            <span className="inline-flex items-center gap-1">
              <Clock size={13} aria-hidden="true" />
              {readingMinutes} min read
            </span>
          )}
          {wordCount > 0 && (
            <span className="inline-flex items-center gap-1">
              <FileText size={13} aria-hidden="true" />
              {wordCount.toLocaleString("en-US")} words
            </span>
          )}
          {publishedLabel && <span>Published {publishedLabel}</span>}
        </div>

        <div
          className="mt-8 font-[Georgia] leading-[1.9] text-foreground [&_h2]:mb-3 [&_h2]:mt-8 [&_h2]:font-heading [&_h2]:text-2xl [&_h2]:font-semibold [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:my-4 [&_ul]:list-disc [&_ul]:pl-6"
          style={{ fontSize, lineHeight: 1.9 }}
          dangerouslySetInnerHTML={{ __html: chapter.content }}
        />

        <nav
          className="mt-12 grid gap-3 border-t border-border pt-6 sm:grid-cols-2"
          aria-label="Chapter navigation"
        >
          {previousChapter ? (
            <Link
              href={`/stories/${previousChapter.slug}`}
              className="rounded-md border border-border px-4 py-3 transition-colors hover:border-accent"
            >
              <span className="block text-xs font-medium text-muted">
                ← Previous chapter
              </span>
              <span className="mt-1 block truncate text-sm font-semibold">
                Ch. {previousChapter.chapter_number}: {previousChapter.title}
              </span>
            </Link>
          ) : (
            <Link
              href={`/stories/${story.slug}`}
              className="rounded-md border border-border px-4 py-3 transition-colors hover:border-accent"
            >
              <span className="block text-xs font-medium text-muted">
                ← Back to story
              </span>
              <span className="mt-1 block truncate text-sm font-semibold">
                {story.title}
              </span>
            </Link>
          )}
          {nextChapter ? (
            <Link
              href={`/stories/${nextChapter.slug}`}
              className="rounded-md bg-primary px-4 py-3 text-right text-white transition-opacity hover:opacity-90"
            >
              <span className="block text-xs font-medium text-white/80">
                Next chapter →
              </span>
              <span className="mt-1 block truncate text-sm font-semibold">
                Ch. {nextChapter.chapter_number}: {nextChapter.title}
              </span>
            </Link>
          ) : (
            <Link
              href={`/stories/${story.slug}`}
              className="rounded-md border border-border px-4 py-3 text-right transition-colors hover:border-accent"
            >
              <span className="block text-xs font-medium text-muted">
                All chapters →
              </span>
              <span className="mt-1 block truncate text-sm font-semibold">
                {story.title}
              </span>
            </Link>
          )}
        </nav>

        <div className="mt-8 rounded-lg border border-border bg-background-secondary/50 p-5 text-sm leading-6 text-muted">
          <p className="font-semibold text-foreground">
            Reading <Link href={`/stories/${story.slug}`} className="underline underline-offset-4 hover:text-accent">{story.title}</Link>
          </p>
          <p className="mt-1">
            Spot a typo or formatting issue in this chapter? Let us know via our{" "}
            <Link href="/contact" className="underline underline-offset-4 hover:text-foreground">
              Contact page
            </Link>
            .
          </p>
        </div>

        {relatedStories.length > 0 && (
          <section className="mt-12 border-t border-border pt-8">
            <h2 className="font-heading text-2xl font-semibold">
              More stories to explore
            </h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-3">
              {relatedStories.map((item) => (
                <article key={item.id} className="group">
                  <Link href={`/stories/${item.slug}`} className="block">
                    {item.cover_image_url ? (
                      <div className="relative aspect-[2/3] overflow-hidden rounded-md border border-border bg-background-secondary">
                        <Image
                          src={item.cover_image_url}
                          alt={`Cover for ${item.title}`}
                          fill
                          sizes="(max-width: 640px) 100vw, 220px"
                          className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      </div>
                    ) : (
                      <div className="aspect-[2/3] rounded-md border border-border bg-background-secondary" />
                    )}
                    <h3 className="mt-3 font-heading text-base font-semibold leading-snug group-hover:text-accent">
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
      </div>
    </article>
  );
}
