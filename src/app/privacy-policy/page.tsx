import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { CONTACT_EMAIL, POLICIES_LAST_UPDATED, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Learn how ${SITE_NAME} handles analytics, local browser storage, cookies, and third-party advertising.`,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <Container className="max-w-3xl py-12 md:py-16">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
        Last updated {POLICIES_LAST_UPDATED}
      </p>
      <h1 className="mt-2 font-heading text-4xl font-semibold">Privacy Policy</h1>
      <div className="mt-6 space-y-8 leading-7 text-muted">
        <section>
          <h2 className="font-heading text-2xl font-semibold text-foreground">
            Information we collect &amp; how the site works
          </h2>
          <p className="mt-3">
            {SITE_NAME} does not require visitors to register an account or
            submit personal information to read published stories. We use Google
            Analytics to understand aggregate site usage—such as which stories and
            chapters are read, general device or browser categories, and referral
            sources—so we can improve performance and content quality.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-2xl font-semibold text-foreground">
            Local browser storage
          </h2>
          <p className="mt-3">
            To enhance reading comfort without accounts, {SITE_NAME} stores two
            preferences locally in your browser&apos;s storage (`localStorage`):
          </p>
          <ul className="mt-3 list-disc space-y-1.5 pl-6">
            <li>Your chosen color mode (light or dark theme).</li>
            <li>
              Your approximate scroll progress within individual chapters so you
              can resume reading on the same device.
            </li>
          </ul>
          <p className="mt-3">
            This information remains on your device and can be cleared at any time
            through your browser settings.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-2xl font-semibold text-foreground">
            Cookies &amp; Google advertising
          </h2>
          <p className="mt-3">
            Third-party vendors, including Google, use cookies to serve ads based
            on a user&apos;s prior visits to this website or other websites.
            Google&apos;s use of advertising cookies enables it and its partners
            to serve ads to visitors based on their visits to {SITE_NAME} and/or
            other sites on the Internet.
          </p>
          <p className="mt-3">
            Visitors may opt out of personalized advertising by visiting{" "}
            <a
              href="https://adssettings.google.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-foreground"
            >
              Google Ads Settings
            </a>
            , or manage third-party vendor cookies for personalized advertising at{" "}
            <a
              href="https://www.aboutads.info/choices/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-foreground"
            >
              aboutads.info
            </a>
            . You can also review Google&apos;s{" "}
            <a
              href="https://policies.google.com/technologies/ads"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-foreground"
            >
              advertising and cookie documentation
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="font-heading text-2xl font-semibold text-foreground">
            Consent &amp; regional privacy rights
          </h2>
          <p className="mt-3">
            Depending on your location (including the EEA, UK, Switzerland, or
            certain US states), you may have rights to control cookies, request
            information about personal data processed by third-party services, or
            withdraw consent for personalized advertising. You may adjust cookie
            permissions in your browser or through any consent prompt displayed on
            the site.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-2xl font-semibold text-foreground">
            Third-party services &amp; external links
          </h2>
          <p className="mt-3">
            Services used by {SITE_NAME}, including Google Analytics and Google
            AdSense, operate under their own privacy policies. Please review those
            providers&apos; documentation for details on how they handle data.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-2xl font-semibold text-foreground">
            Updates &amp; privacy contact
          </h2>
          <p className="mt-3">
            This policy may be updated periodically as the site evolves; the date
            at the top reflects the latest revision. If you have questions about
            this Privacy Policy, please contact us at{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="underline underline-offset-4 hover:text-foreground"
            >
              {CONTACT_EMAIL}
            </a>{" "}
            or visit our{" "}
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
