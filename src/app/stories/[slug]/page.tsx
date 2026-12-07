import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { getPublishedChapters, getStoryBySlug } from "@/lib/supabase/data";

export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const story = await getStoryBySlug(slug);
  return {
    title: story.title,
    description: story.description,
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

export default async function StoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const story = await getStoryBySlug(slug);
  const chapters = await getPublishedChapters(story.id);
  const firstChapter = chapters[0];

  return (
    <Container className="py-10 md:py-14">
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
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">{story.description}</p>
          {firstChapter && (
            <Link
              href={`/stories/${story.slug}/${firstChapter.chapter_number}`}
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
                  href={`/stories/${story.slug}/${chapter.chapter_number}`}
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
