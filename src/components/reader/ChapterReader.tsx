"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Chapter, Story } from "@/lib/types";

type Props = {
  story: Story;
  chapter: Chapter;
  previousChapter: Chapter | null;
  nextChapter: Chapter | null;
  totalChapterCount?: number;
};

export function ChapterReader({
  story,
  chapter,
  previousChapter,
  nextChapter,
  totalChapterCount,
}: Props) {
  const [fontSize, setFontSize] = useState(19);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const progressKey = `reading-progress:${story.slug}:${chapter.chapter_number}`;
    const savedProgress = Number(localStorage.getItem(progressKey) ?? 0);
    if (savedProgress > 0) {
      requestAnimationFrame(() => {
        window.scrollTo(0, (savedProgress / 100) * (document.documentElement.scrollHeight - window.innerHeight));
      });
    }

    function updateProgress() {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const nextProgress = scrollable > 0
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
        <div className="h-full bg-accent transition-[width]" style={{ width: `${progress}%` }} />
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
                <span className="block truncate text-sm font-semibold">{story.title}</span>
                <span className="block truncate text-xs text-muted">Chapter {chapter.chapter_number}: {chapter.title}</span>
              </span>
            </span>
          </Link>
          <div className="flex shrink-0 items-center gap-1">
            <button type="button" onClick={() => setFontSize((size) => Math.max(16, size - 1))} className="h-9 w-9 rounded-md border border-border" aria-label="Decrease font size">A−</button>
            <button type="button" onClick={() => setFontSize((size) => Math.min(24, size + 1))} className="h-9 w-9 rounded-md border border-border" aria-label="Increase font size">A+</button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[720px] px-5 py-10 sm:px-8 md:py-14">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
          Chapter {chapter.chapter_number}
          {totalChapterCount ? ` of ${totalChapterCount}` : ""}
        </p>
        <h1 className="mt-3 font-heading text-3xl font-semibold md:text-4xl">{chapter.title}</h1>
        <div
          className="mt-8 font-[Georgia] leading-[1.9] text-foreground [&_p]:my-4 [&_h2]:mt-8 [&_h2]:mb-3 [&_h2]:font-heading [&_h2]:text-2xl [&_h2]:font-semibold [&_ol]:list-decimal [&_ol]:pl-6 [&_ul]:list-disc [&_ul]:pl-6"
          style={{ fontSize, lineHeight: 1.9 }}
          dangerouslySetInnerHTML={{ __html: chapter.content }}
        />

        <nav className="mt-12 grid grid-cols-2 gap-3 border-t border-border pt-6" aria-label="Chapter navigation">
          {previousChapter ? (
            <Link href={`/stories/${previousChapter.slug}`} className="rounded-md border border-border px-4 py-3 text-sm font-semibold">
              ← Previous
            </Link>
          ) : (
            <Link href={`/stories/${story.slug}`} className="rounded-md border border-border px-4 py-3 text-sm font-semibold">
              ← Back to story
            </Link>
          )}
          {nextChapter ? (
            <Link href={`/stories/${nextChapter.slug}`} className="rounded-md bg-primary px-4 py-3 text-right text-sm font-semibold text-white">
              Next →
            </Link>
          ) : (
            <Link href={`/stories/${story.slug}`} className="rounded-md border border-border px-4 py-3 text-right text-sm font-semibold">
              Story →
            </Link>
          )}
        </nav>
      </div>
    </article>
  );
}
