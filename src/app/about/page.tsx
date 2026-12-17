import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about ChillNFreeStory, a place to discover and read serialized fiction.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <Container className="max-w-3xl py-12 md:py-16">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
        About us
      </p>
      <h1 className="mt-2 font-heading text-4xl font-semibold">About ChillNFreeStory</h1>
      <div className="mt-6 space-y-5 leading-7 text-muted">
        <p>
          ChillNFreeStory is a digital reading site for serialized fiction.
          Readers can discover published stories, learn about each one, and read
          available chapters at their own pace.
        </p>
        <p>
          Story pages provide summaries and author credits, while chapter pages
          make it easy to continue reading in order. New chapters may be added
          over time.
        </p>
      </div>
    </Container>
  );
}
