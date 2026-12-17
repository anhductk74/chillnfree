import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";

export const metadata: Metadata = {
  title: "Copyright Policy",
  description:
    "Learn how to report an alleged copyright issue involving ChillNFreeStory.",
  alternates: { canonical: "/copyright" },
};

export default function CopyrightPage() {
  return (
    <Container className="max-w-3xl py-12 md:py-16">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
        Copyright
      </p>
      <h1 className="mt-2 font-heading text-4xl font-semibold">
        Copyright Policy
      </h1>
      <div className="mt-6 space-y-8 leading-7 text-muted">
        <section>
          <h2 className="font-heading text-2xl font-semibold text-foreground">
            Ownership and permissions
          </h2>
          <p className="mt-3">
            Stories and materials published on ChillNFreeStory belong to their
            respective creators or rights holders. Readers may not copy,
            republish, or redistribute content without permission.
          </p>
        </section>
        <section>
          <h2 className="font-heading text-2xl font-semibold text-foreground">
            Reporting a copyright concern
          </h2>
          <p className="mt-3">
            A rights holder or authorized representative should provide the
            page URL, a description of the material, evidence of ownership or
            authorization, and accurate contact details. Use the{" "}
            <a href="/contact" className="underline underline-offset-4 hover:text-foreground">
              Contact
            </a>{" "}
            page for the current reporting channel.
          </p>
        </section>
        <section>
          <h2 className="font-heading text-2xl font-semibold text-foreground">
            Review
          </h2>
          <p className="mt-3">
            Reports are reviewed against the specific pages and materials cited.
            We may request additional information to verify a claim before any
            publication or account action is taken.
          </p>
        </section>
      </div>
    </Container>
  );
}
