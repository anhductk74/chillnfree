import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { CONTACT_EMAIL, POLICIES_LAST_UPDATED, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Read the terms for accessing and using the ${SITE_NAME} website.`,
  alternates: { canonical: "/terms-of-service" },
};

export default function TermsOfServicePage() {
  return (
    <Container className="max-w-3xl py-12 md:py-16">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
        Last updated {POLICIES_LAST_UPDATED}
      </p>
      <h1 className="mt-2 font-heading text-4xl font-semibold">
        Terms of Service
      </h1>
      <div className="mt-6 space-y-8 leading-7 text-muted">
        <section>
          <h2 className="font-heading text-2xl font-semibold text-foreground">
            Using the site
          </h2>
          <p className="mt-3">
            You may use {SITE_NAME} to browse and read published stories for
            personal, non-commercial purposes. By accessing the site, you agree
            not to misuse the service, scrape content automatically in a way that
            disrupts availability, interfere with advertising or security
            features, or attempt to access restricted areas.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-2xl font-semibold text-foreground">
            Content &amp; intellectual property
          </h2>
          <p className="mt-3">
            Stories, chapters, cover artwork, site design, and editorial text on{" "}
            {SITE_NAME} are protected by copyright and related
            intellectual-property rights. You may not copy, republish, sell, or
            redistribute materials from this site without permission from the
            respective rights holder. Please review our{" "}
            <Link
              href="/copyright"
              className="underline underline-offset-4 hover:text-foreground"
            >
              Copyright Policy
            </Link>{" "}
            for reporting procedures.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-2xl font-semibold text-foreground">
            Third-party services &amp; advertising
          </h2>
          <p className="mt-3">
            {SITE_NAME} uses analytics and may display third-party advertising to
            keep reading free. Links or advertisements leading to external sites
            are governed by the terms and privacy policies of those third parties.
            See our{" "}
            <Link
              href="/privacy-policy"
              className="underline underline-offset-4 hover:text-foreground"
            >
              Privacy Policy
            </Link>{" "}
            for details.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-2xl font-semibold text-foreground">
            Availability, disclaimers &amp; changes
          </h2>
          <p className="mt-3">
            Content and features may be updated, paused, or removed as the library
            evolves, and the site is provided on an &ldquo;as available&rdquo;
            basis. Continued use of {SITE_NAME} after updated terms are posted
            indicates acceptance of the revised terms.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-2xl font-semibold text-foreground">
            Contact
          </h2>
          <p className="mt-3">
            Questions about these Terms of Service may be sent to{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="underline underline-offset-4 hover:text-foreground"
            >
              {CONTACT_EMAIL}
            </a>{" "}
            or via our{" "}
            <Link
              href="/contact"
              className="underline underline-offset-4 hover:text-foreground"
            >
              Contact
            </Link>{" "}
            page.
          </p>
        </section>
      </div>
    </Container>
  );
}
