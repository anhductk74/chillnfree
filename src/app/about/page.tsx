import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${SITE_NAME}, our mission, editorial approach, and commitment to distraction-free serialized fiction.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <Container className="max-w-3xl py-12 md:py-16">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
        About us
      </p>
      <h1 className="mt-2 font-heading text-4xl font-semibold">
        About {SITE_NAME}
      </h1>
      <div className="mt-6 space-y-8 leading-7 text-muted">
        <section>
          <h2 className="font-heading text-2xl font-semibold text-foreground">
            A calm home for serialized fiction
          </h2>
          <p className="mt-3">
            {SITE_NAME} is an independent digital reading platform built for
            readers who enjoy settling into English-language fiction one chapter at
            a time. Every published story is organized with a dedicated summary
            page, a clear table of contents, and straightforward navigation so you
            can focus on the narrative without paywalls or mandatory accounts.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-2xl font-semibold text-foreground">
            How we design the reading experience
          </h2>
          <p className="mt-3">
            Great stories deserve a comfortable page. Our reader includes:
          </p>
          <ul className="mt-3 list-disc space-y-1.5 pl-6">
            <li>
              Adjustable typography and generous line spacing for long reading
              sessions on desktop and mobile devices.
            </li>
            <li>
              Light and dark color modes that follow your preference and save
              automatically in your browser.
            </li>
            <li>
              Local reading-progress tracking so you can pick up a chapter close
              to where you left off without signing in.
            </li>
            <li>
              Clear chapter-to-chapter navigation, estimated reading times, and
              direct links back to each story&apos;s full chapter index.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="font-heading text-2xl font-semibold text-foreground">
            Editorial standards &amp; content stewardship
          </h2>
          <p className="mt-3">
            Every story published on {SITE_NAME} goes through formatting and
            readability checks before appearing in our public library. Story pages
            credit their listed authors and provide summaries to help readers
            decide what to read next. We review reader feedback and correction
            reports carefully to keep chapters accurate, complete, and cleanly
            presented.
          </p>
          <p className="mt-3">
            We respect the rights of creators and rights holders. Details about
            ownership and how to raise a concern are available in our{" "}
            <Link
              href="/copyright"
              className="underline underline-offset-4 hover:text-foreground"
            >
              Copyright Policy
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className="font-heading text-2xl font-semibold text-foreground">
            Get in touch
          </h2>
          <p className="mt-3">
            {SITE_NAME} is actively maintained and updated as new chapters are
            published. If you have questions, suggestions, or corrections to
            report, please visit our{" "}
            <Link
              href="/contact"
              className="underline underline-offset-4 hover:text-foreground"
            >
              Contact
            </Link>{" "}
            page or email us directly at{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="underline underline-offset-4 hover:text-foreground"
            >
              {CONTACT_EMAIL}
            </a>
            . Ready to start reading? Browse the{" "}
            <Link
              href="/discover"
              className="underline underline-offset-4 hover:text-foreground"
            >
              full story library
            </Link>
            .
          </p>
        </section>
      </div>
    </Container>
  );
}
