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
        <Container className="py-16 md:py-24">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              Stories to settle into
            </p>
            <h1 className="font-heading text-4xl leading-tight font-semibold text-foreground sm:text-5xl md:text-6xl">
              Find your next favorite story
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
              Browse serialized fiction, meet memorable characters, and follow
              each story one chapter at a time.
            </p>
            <Link
              href="/discover"
              className="mt-7 inline-flex h-12 items-center gap-2 rounded-md bg-primary px-6 font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              Browse all stories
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
