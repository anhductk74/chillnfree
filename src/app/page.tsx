import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, BookmarkCheck, SlidersHorizontal } from "lucide-react";
import { Container } from "@/components/layout/Container";
import {
  FeaturedStories,
  FeaturedStoriesFallback,
} from "@/components/home/FeaturedStories";
import { RecentChapters } from "@/components/home/RecentChapters";

export const instant = false;

const readingFeatures = [
  {
    icon: BookOpen,
    title: "Chapter-by-chapter flow",
    description:
      "Every story has a clear summary page, full chapter list, and straightforward navigation from start to latest update.",
  },
  {
    icon: SlidersHorizontal,
    title: "Comfortable typography",
    description:
      "Adjust reading font size on the fly, switch between light and dark modes, and enjoy clean spacing on any screen.",
  },
  {
    icon: BookmarkCheck,
    title: "No account required",
    description:
      "Reading progress is saved privately in your own browser so you can step away and return without signing up.",
  },
];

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
              ChillNFreeStory is a free reading platform for published
              English-language fiction. Explore complete story summaries, follow
              each chapter in order, and read comfortably without a subscription
              or sign-in.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/discover"
                className="inline-flex h-12 items-center gap-2 rounded-md bg-primary px-6 font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                Browse all stories
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link
                href="/about"
                className="inline-flex h-12 items-center rounded-md border border-border px-6 font-semibold hover:border-accent hover:text-accent"
              >
                How it works
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <Suspense fallback={<FeaturedStoriesFallback />}>
        <FeaturedStories />
      </Suspense>

      <Suspense fallback={null}>
        <RecentChapters />
      </Suspense>

      <section className="border-t border-border py-14">
        <Container>
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
              Built for readers
            </p>
            <h2 className="mt-2 font-heading text-3xl font-semibold">
              Read freely, follow at your pace
            </h2>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {readingFeatures.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-lg border border-border bg-background-secondary/40 p-6"
              >
                <span className="grid h-10 w-10 place-items-center rounded-md border border-border bg-background text-accent">
                  <Icon size={19} aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-heading text-xl font-semibold">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted">{description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-border bg-background-secondary/50 py-14">
        <Container className="grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
              About ChillNFreeStory
            </p>
            <h2 className="mt-2 font-heading text-3xl font-semibold">
              Questions, corrections, or feedback?
            </h2>
            <p className="mt-4 max-w-2xl leading-7 text-muted">
              Learn more about our editorial approach and reading platform, or
              reach out directly if you spot a typo, broken chapter, or have a
              question about a story.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <Link
              href="/about"
              className="inline-flex h-12 items-center justify-center rounded-md border border-border bg-background px-6 font-semibold hover:border-accent hover:text-accent"
            >
              Learn about us
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-6 font-semibold text-white hover:opacity-90"
            >
              Contact us
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
