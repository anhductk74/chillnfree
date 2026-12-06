import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import {
  FeaturedStories,
  FeaturedStoriesFallback,
} from "@/components/home/FeaturedStories";

export const instant = false;

export default function Home() {
  return (
    <>
      <section className="border-b border-border bg-background">
        <Container className="grid min-h-[520px] items-center py-16">
          <div className="max-w-2xl">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.24em] text-accent">
              ChillNFreeStory
            </p>
            <h1 className="font-heading text-5xl leading-[1.05] font-semibold text-foreground md:text-7xl">
              Find Your Next Favorite Story
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
              Escape into captivating stories, unforgettable characters, and endless adventures.
            </p>
            <Link
              href="/discover"
              className="mt-8 inline-flex h-12 items-center gap-2 rounded-md bg-primary px-6 font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              Explore Stories
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>

      <Suspense fallback={<FeaturedStoriesFallback />}>
        <FeaturedStories />
      </Suspense>
    </>
  );
}
