import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { DiscoverCatalog } from "@/components/discover/DiscoverCatalog";
import {
  getPublishedChapterCountsByStory,
  getPublishedStories,
} from "@/lib/supabase/data";

export const instant = false;

export const metadata: Metadata = {
  title: "Discover Stories",
  description:
    "Browse published serialized fiction, compare story summaries, and read available chapters online for free.",
  alternates: {
    canonical: "/discover",
  },
};

export default async function DiscoverPage() {
  const [stories, chapterCounts] = await Promise.all([
    getPublishedStories(100),
    getPublishedChapterCountsByStory(),
  ]);

  const storiesWithCounts = stories.map((story) => ({
    ...story,
    chapterCount: chapterCounts[story.id] ?? 0,
  }));

  return (
    <Container className="py-12">
      <header className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
          The story library
        </p>
        <h1 className="mt-2 font-heading text-4xl font-semibold">
          Discover stories
        </h1>
        <p className="mt-4 leading-7 text-muted">
          Explore our published fiction library, search by title or author, read
          each story&apos;s summary, and jump straight into any available
          chapter.
        </p>
      </header>
      {storiesWithCounts.length === 0 ? (
        <p className="mt-8 border border-border bg-background-secondary px-6 py-10 text-muted">
          No stories are available yet. Please check back soon.
        </p>
      ) : (
        <DiscoverCatalog stories={storiesWithCounts} />
      )}
    </Container>
  );
}
