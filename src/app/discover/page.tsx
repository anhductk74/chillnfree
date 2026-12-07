import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { getPublishedStories } from "@/lib/supabase/data";

export const instant = false;

export const metadata: Metadata = {
  title: "Discover Stories",
  description:
    "Browse the latest serialized fiction and find a story to read chapter by chapter.",
  alternates: {
    canonical: "/discover",
  },
};

export default async function DiscoverPage() {
  const stories = await getPublishedStories(100);

  return (
    <Container className="py-12">
      <header className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
          The story library
        </p>
        <h1 className="mt-2 font-heading text-4xl font-semibold">Discover stories</h1>
        <p className="mt-4 leading-7 text-muted">
          Explore our published stories, learn what each one is about, and
          continue reading through its available chapters.
        </p>
      </header>
      {stories.length === 0 ? (
        <p className="mt-8 border border-border bg-background-secondary px-6 py-10 text-muted">
          No stories are available yet. Please check back soon.
        </p>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stories.map((story) => (
            <article key={story.id} className="group">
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
              {story.author_name.trim() && (
                <p className="mt-3 text-xs font-medium text-muted">
                  By {story.author_name}
                </p>
              )}
            </article>
          ))}
        </div>
      )}
    </Container>
  );
}
