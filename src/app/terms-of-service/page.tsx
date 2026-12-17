import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Read the terms for accessing and using the ChillNFreeStory website.",
  alternates: { canonical: "/terms-of-service" },
};

export default function TermsOfServicePage() {
  return (
    <Container className="max-w-3xl py-12 md:py-16">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
        Last updated December 7, 2026
      </p>
      <h1 className="mt-2 font-heading text-4xl font-semibold">Terms of Service</h1>
      <div className="mt-6 space-y-8 leading-7 text-muted">
        <section>
          <h2 className="font-heading text-2xl font-semibold text-foreground">
            Using the site
          </h2>
          <p className="mt-3">
            You may use ChillNFreeStory to browse and read content for personal,
            non-commercial purposes. Do not misuse the site, disrupt its
            operation, or attempt to access areas or data that are not made
            available to you.
          </p>
        </section>
        <section>
          <h2 className="font-heading text-2xl font-semibold text-foreground">
            Content
          </h2>
          <p className="mt-3">
            Stories, chapters, images, and other materials may be protected by
            intellectual-property rights. Do not copy, republish, or distribute
            material from this site without permission from the applicable
            rights holder.
          </p>
        </section>
        <section>
          <h2 className="font-heading text-2xl font-semibold text-foreground">
            Availability and changes
          </h2>
          <p className="mt-3">
            Content and features may change, and the site may occasionally be
            unavailable. These terms may also be updated; continued use of the
            site after an update means you accept the revised terms.
          </p>
        </section>
      </div>
    </Container>
  );
}
