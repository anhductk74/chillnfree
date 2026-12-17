import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Find contact and content-correction information for ChillNFreeStory.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <Container className="max-w-3xl py-12 md:py-16">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
        Get in touch
      </p>
      <h1 className="mt-2 font-heading text-4xl font-semibold">Contact</h1>
      <div className="mt-6 space-y-5 leading-7 text-muted">
        <p>
          We do not currently publish a direct email address or offer a contact
          form. We will update this page when a public contact channel is
          available.
        </p>
        <p>
          If you are preparing a content correction request, note the story
          title, chapter number, page URL, and the specific issue so it can be
          reviewed.
        </p>
      </div>
    </Container>
  );
}
