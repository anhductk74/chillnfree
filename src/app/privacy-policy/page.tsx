import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how ChillNFreeStory handles site usage information, analytics, cookies, and advertising.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <Container className="max-w-3xl py-12 md:py-16">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
        Last updated December 7, 2026
      </p>
      <h1 className="mt-2 font-heading text-4xl font-semibold">Privacy Policy</h1>
      <div className="mt-6 space-y-8 leading-7 text-muted">
        <section>
          <h2 className="font-heading text-2xl font-semibold text-foreground">
            Information and site usage
          </h2>
          <p className="mt-3">
            ChillNFreeStory uses Google Analytics to understand how visitors
            use the site, such as which pages are visited. Analytics providers
            may process technical information such as browser, device, and
            interaction data to provide these reports.
          </p>
        </section>
        <section>
          <h2 className="font-heading text-2xl font-semibold text-foreground">
            Cookies and advertising
          </h2>
          <p className="mt-3">
            Analytics and third-party services may use cookies or similar
            technologies. If advertising is enabled on this site, Google and
            its partners may also use cookies to serve, measure, or personalize
            ads, subject to your settings and applicable consent requirements.
            You can manage cookies in your browser and review Google’s{" "}
            <a
              href="https://policies.google.com/technologies/ads"
              className="underline underline-offset-4 hover:text-foreground"
            >
              advertising and cookie information
            </a>
            .
          </p>
        </section>
        <section>
          <h2 className="font-heading text-2xl font-semibold text-foreground">
            Third-party services
          </h2>
          <p className="mt-3">
            Services linked from or used by this site, including Google
            Analytics, operate under their own privacy terms. Please review
            those providers’ policies to learn how they handle information.
          </p>
        </section>
        <section>
          <h2 className="font-heading text-2xl font-semibold text-foreground">
            Policy updates
          </h2>
          <p className="mt-3">
            This policy may be updated as the site changes. The date at the top
            of this page indicates when it was last reviewed.
          </p>
        </section>
      </div>
    </Container>
  );
}
