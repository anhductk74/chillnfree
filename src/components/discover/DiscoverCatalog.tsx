"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import type { Story } from "@/lib/types";
import { formatDisplayDate } from "@/lib/site";

type StoryWithCount = Story & {
  chapterCount: number;
};

type SortOption = "newest" | "chapters" | "title";

export function DiscoverCatalog({ stories }: { stories: StoryWithCount[] }) {
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("newest");

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    const list = term
      ? stories.filter(
          (story) =>
            story.title.toLowerCase().includes(term) ||
            story.author_name.toLowerCase().includes(term) ||
            story.description.toLowerCase().includes(term),
        )
      : [...stories];

    list.sort((a, b) => {
      if (sortBy === "chapters") {
        return b.chapterCount - a.chapterCount || a.title.localeCompare(b.title);
      }
      if (sortBy === "title") {
        return a.title.localeCompare(b.title);
      }
      const dateA = a.published_at ? new Date(a.published_at).getTime() : 0;
      const dateB = b.published_at ? new Date(b.published_at).getTime() : 0;
      return dateB - dateA;
    });

    return list;
  }, [stories, query, sortBy]);

  return (
    <div className="mt-8">
      <div className="flex flex-col gap-3 border-y border-border py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-md">
          <Search
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by title, author, or summary…"
            aria-label="Search stories"
            className="h-10 w-full rounded-md border border-border bg-background pl-9 pr-9 text-sm text-foreground placeholder:text-muted focus:border-accent focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-muted hover:text-foreground"
            >
              <X size={14} aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex items-center justify-between gap-4 sm:justify-end">
          <p className="text-xs font-medium text-muted">
            {filtered.length} {filtered.length === 1 ? "story" : "stories"}
          </p>
          <label className="flex items-center gap-2 text-xs font-medium text-muted">
            <span>Sort</span>
            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value as SortOption)}
              className="h-10 rounded-md border border-border bg-background px-3 text-sm text-foreground focus:border-accent focus:outline-none"
            >
              <option value="newest">Newest</option>
              <option value="chapters">Most chapters</option>
              <option value="title">Title A–Z</option>
            </select>
          </label>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-lg border border-border bg-background-secondary px-6 py-10 text-center">
          <p className="text-muted">No stories matched &ldquo;{query}&rdquo;.</p>
          <button
            type="button"
            onClick={() => setQuery("")}
            className="mt-4 inline-flex h-10 items-center rounded-md border border-border bg-background px-4 text-sm font-medium hover:border-accent hover:text-accent"
          >
            Show all stories
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((story) => {
            const updatedLabel = formatDisplayDate(
              story.updated_at || story.published_at,
            );
            return (
              <article key={story.id} className="group flex flex-col">
                <Link href={`/stories/${story.slug}`} className="block">
                  {story.cover_image_url ? (
                    <div className="relative aspect-[2/3] overflow-hidden rounded-lg border border-border bg-background-secondary">
                      <Image
                        src={story.cover_image_url}
                        alt={`Cover of ${story.title}`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                  ) : (
                    <div className="aspect-[2/3] rounded-lg border border-border bg-background-secondary" />
                  )}
                  <h2 className="mt-4 font-heading text-xl font-semibold group-hover:text-accent">
                    {story.title}
                  </h2>
                  {story.description.trim() && (
                    <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted">
                      {story.description}
                    </p>
                  )}
                </Link>
                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-muted">
                  {story.author_name.trim() && <span>By {story.author_name}</span>}
                  <span>
                    {story.chapterCount}{" "}
                    {story.chapterCount === 1 ? "chapter" : "chapters"}
                  </span>
                  {updatedLabel && <span>{updatedLabel}</span>}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
