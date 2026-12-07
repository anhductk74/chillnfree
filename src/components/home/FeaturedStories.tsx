import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { getPublishedStories } from "@/lib/supabase/data";

export async function FeaturedStories() {
  const stories = await getPublishedStories(8);
  return (
    <section className="py-14">
      <Container>
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
              New releases
            </p>
            <h2 className="mt-2 font-heading text-3xl font-semibold">Latest stories</h2>
          </div>
          {stories.length > 0 && (
            <Link href="/discover" className="text-sm font-semibold text-primary hover:text-accent">
              Browse all
            </Link>
          )}
        </div>

        {stories.length === 0 ? (
          <p className="border border-border bg-background-secondary px-6 py-10 text-muted">
            New stories are being prepared. Please check back soon.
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
                  {story.description.trim() && (
                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted">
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
    </section>
  );
}

export function FeaturedStoriesFallback() {
  return (
    <section className="py-14">
      <Container>
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
            New releases
          </p>
          <h2 className="mt-2 font-heading text-3xl font-semibold">Latest stories</h2>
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
