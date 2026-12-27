import Link from "next/link";
import { BookOpen, Clock } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { getRecentPublishedChapters } from "@/lib/supabase/data";
import {
  buildExcerpt,
  countWords,
  estimateReadingMinutes,
  formatDisplayDate,
  stripHtml,
} from "@/lib/site";

export async function RecentChapters() {
  const items = await getRecentPublishedChapters(6);
  if (items.length === 0) return null;

  return (
    <section className="border-t border-border bg-background-secondary/50 py-14">
      <Container>
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
              Fresh updates
            </p>
            <h2 className="mt-2 font-heading text-3xl font-semibold">
              Recently published chapters
            </h2>
          </div>
          <Link
            href="/discover"
            className="text-sm font-semibold text-primary hover:text-accent"
          >
            View library
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map(({ chapter, story }) => {
            const words = countWords(chapter.content);
            const minutes = estimateReadingMinutes(words);
            const dateLabel = formatDisplayDate(chapter.published_at);
            const excerpt = buildExcerpt(stripHtml(chapter.content), 120);

            return (
              <article
                key={chapter.id}
                className="flex flex-col justify-between rounded-lg border border-border bg-background p-5 transition-colors hover:border-accent"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-accent">
                    <Link
                      href={`/stories/${story.slug}`}
                      className="hover:underline underline-offset-4"
                    >
                      {story.title}
                    </Link>
                  </p>
                  <h3 className="mt-2 font-heading text-xl font-semibold leading-snug">
                    <Link
                      href={`/stories/${chapter.slug}`}
                      className="hover:text-accent"
                    >
                      Chapter {chapter.chapter_number}: {chapter.title}
                    </Link>
                  </h3>
                  {excerpt && (
                    <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted">
                      {excerpt}
                    </p>
                  )}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3 text-xs text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock size={13} aria-hidden="true" />
                    {minutes} min read
                  </span>
                  {dateLabel && <span>{dateLabel}</span>}
                  <Link
                    href={`/stories/${chapter.slug}`}
                    className="inline-flex items-center gap-1 font-semibold text-primary hover:text-accent"
                  >
                    <BookOpen size={13} aria-hidden="true" />
                    Read
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
