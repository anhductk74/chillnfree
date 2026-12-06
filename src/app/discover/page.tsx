import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { getPublishedStories } from "@/lib/supabase/data";

export const instant = false;

export default async function DiscoverPage() {
  const stories = await getPublishedStories(100);

  return (
    <Container className="py-12">
      <h1 className="font-heading text-4xl font-semibold">Discover Stories</h1>
      {stories.length === 0 ? (
        <p className="mt-8 border border-border bg-background-secondary px-6 py-10 text-muted">
          No published stories are available yet.
        </p>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stories.map((story) => (
            <article key={story.id}>
              <Link href={`/stories/${story.slug}`}>
                {story.cover_image_url && (
                  <div className="relative aspect-[2/3] overflow-hidden rounded-lg border border-border">
                    <Image src={story.cover_image_url} alt={`Cover for ${story.title}`} fill sizes="25vw" className="object-cover" />
                  </div>
                )}
                <h2 className="mt-4 font-heading text-xl font-semibold">{story.title}</h2>
              </Link>
            </article>
          ))}
        </div>
      )}
    </Container>
  );
}
