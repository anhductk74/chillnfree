"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Container } from "@/components/layout/Container";
import { getStoryCoverPublicUrl } from "@/lib/storage/story-cover-url";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import type { Story } from "@/lib/types";

export function FeaturedStories() {
  const [stories, setStories] = useState<Story[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadStories() {
      const supabase = createSupabaseBrowserClient();
      const { data, error: queryError } = await supabase
        .from("stories")
        .select("*")
        .eq("status", "published")
        .order("published_at", { ascending: false })
        .limit(8);

      if (queryError) throw queryError;

      const publishedStories = ((data ?? []) as Story[]).map((story) => ({
        ...story,
        cover_image_url: getStoryCoverPublicUrl(
          story.cover_image_url,
          (imagePath) =>
            supabase.storage.from("story-covers").getPublicUrl(imagePath).data.publicUrl,
        ),
      }));

      if (!cancelled) setStories(publishedStories);
    }

    void loadStories().catch((cause: unknown) => {
      if (!cancelled) {
        setError(
          cause instanceof Error ? cause.message : "Unable to load published stories.",
        );
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="py-14">
      <Container>
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
              Published stories
            </p>
            <h2 className="mt-2 font-heading text-3xl font-semibold">Featured Stories</h2>
          </div>
          {stories && stories.length > 0 && (
            <Link href="/discover" className="text-sm font-semibold text-primary hover:text-accent">
              View all
            </Link>
          )}
        </div>

        {error ? (
          <p role="alert" className="border border-border bg-background-secondary px-6 py-10 text-muted">
            Unable to load published stories: {error}
          </p>
        ) : stories === null ? (
          <FeaturedStoriesFallbackContent />
        ) : stories.length === 0 ? (
          <p className="border border-border bg-background-secondary px-6 py-10 text-muted">
            No published stories are available yet.
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {stories.map((story) => (
              <article key={story.id} className="group">
                <Link href={`/stories/${story.slug}`} className="block">
                  {story.cover_image_url ? (
                    <div className="relative aspect-[2/3] overflow-hidden rounded-lg border border-border bg-background-secondary">
                      <Image
                        src={story.cover_image_url}
                        alt={`Cover for ${story.title}`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                  ) : (
                    <div className="aspect-[2/3] rounded-lg border border-border bg-background-secondary" />
                  )}
                  <h3 className="mt-4 font-heading text-xl font-semibold leading-snug group-hover:text-accent">
                    {story.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted">
                    {story.description}
                  </p>
                </Link>
                <p className="mt-3 text-xs font-medium text-muted">By {story.author_name}</p>
                <Link
                  href={`/stories/${story.slug}`}
                  className="mt-4 inline-flex h-10 items-center rounded-md border border-border px-4 text-sm font-semibold hover:border-accent hover:text-accent"
                >
                  Read Now
                </Link>
              </article>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}

export function FeaturedStoriesFallback() {
  return (
    <section className="py-14">
      <Container>
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
            Published stories
          </p>
          <h2 className="mt-2 font-heading text-3xl font-semibold">Featured Stories</h2>
        </div>
        <FeaturedStoriesFallbackContent />
      </Container>
    </section>
  );
}

function FeaturedStoriesFallbackContent() {
  return (
    <div
      className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
      aria-label="Loading featured stories"
    >
      {Array.from({ length: 4 }, (_, index) => (
        <div key={index} aria-hidden="true">
          <div className="aspect-[2/3] rounded-lg border border-border bg-background-secondary" />
          <div className="mt-4 h-6 w-3/4 rounded bg-background-secondary" />
          <div className="mt-3 h-4 w-1/2 rounded bg-background-secondary" />
        </div>
      ))}
    </div>
  );
}
