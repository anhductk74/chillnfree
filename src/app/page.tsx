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
              ChillNFreeStory is a free reading platform for published English-language
              fiction. Explore available stories and follow each chapter in order,
              without a subscription or sign-in.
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

      <section className="border-t border-border py-14">
        <Container className="grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
              About ChillNFreeStory
            </p>
            <h2 className="mt-2 font-heading text-3xl font-semibold">
              Read freely, follow at your pace
            </h2>
            <p className="mt-4 max-w-2xl leading-7 text-muted">
              Discover serialized stories, open a chapter directly, and continue
              through the library as new published chapters become available.
            </p>
          </div>
          <Link
            href="/about"
            className="inline-flex h-12 items-center justify-center rounded-md border border-border px-6 font-semibold hover:border-accent hover:text-accent"
          >
            Learn about us
          </Link>
        </Container>
      </section>
    </>
  );
}
