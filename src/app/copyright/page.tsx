import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { CONTACT_EMAIL, POLICIES_LAST_UPDATED, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Copyright Policy",
  description: `Learn how ownership, permissions, and copyright takedown requests are handled on ${SITE_NAME}.`,
  alternates: { canonical: "/copyright" },
};

export default function CopyrightPage() {
  return (
    <Container className="max-w-3xl py-12 md:py-16">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
        Last updated {POLICIES_LAST_UPDATED}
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
            Stories, chapters, artwork, and supporting materials published on{" "}
            {SITE_NAME} belong to their respective creators or rights holders.
            Visitors may read published material for personal use, and may not
            copy, republish, mirror, or redistribute content without prior written
            permission from the rights holder.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-2xl font-semibold text-foreground">
            How to report a copyright concern
          </h2>
          <p className="mt-3">
            If you believe material on {SITE_NAME} infringes your copyright, send
            a notice directly to{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`${SITE_NAME} Copyright Notice`)}`}
              className="font-medium text-foreground underline underline-offset-4 hover:text-accent"
            >
              {CONTACT_EMAIL}
            </a>{" "}
            (also listed on our{" "}
            <Link
              href="/contact"
              className="underline underline-offset-4 hover:text-foreground"
            >
              Contact
            </Link>{" "}
            page) including:
          </p>
          <ul className="mt-3 list-disc space-y-1.5 pl-6">
            <li>Your full name, role, and a valid reply email address.</li>
            <li>The exact URL(s) on {SITE_NAME} where the material appears.</li>
            <li>
              A description of the copyrighted work and evidence of ownership or
              authorization to act on the owner&apos;s behalf.
            </li>
            <li>
              A good-faith statement that the disputed use is not authorized by
              the rights holder, its agent, or the law.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="font-heading text-2xl font-semibold text-foreground">
            Review &amp; response
          </h2>
          <p className="mt-3">
            Valid reports are reviewed promptly—typically within 2 to 5 business
            days. We may request additional verification when necessary and will
            remove, restrict, or correct confirmed infringing material promptly.
          </p>
        </section>
      </div>
    </Container>
  );
}
