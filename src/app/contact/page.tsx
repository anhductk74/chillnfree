import type { Metadata } from "next";
import Link from "next/link";
import { Mail } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { CopyEmailButton } from "@/components/contact/CopyEmailButton";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${SITE_NAME} for reader feedback, story corrections, copyright notices, or general inquiries.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <Container className="max-w-3xl py-12 md:py-16">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
        Get in touch
      </p>
      <h1 className="mt-2 font-heading text-4xl font-semibold">Contact {SITE_NAME}</h1>
      <p className="mt-5 text-lg leading-8 text-muted">
        We welcome reader feedback, content correction reports, technical issue
        notices, and copyright inquiries. Reach our editorial team directly using
        the email address below.
      </p>

      <div className="mt-8 rounded-lg border border-border bg-background-secondary p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md border border-border bg-background text-accent">
              <Mail size={20} aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                Direct Email
              </p>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-lg font-semibold text-foreground underline decoration-border underline-offset-4 hover:text-accent hover:decoration-accent"
              >
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>
          <CopyEmailButton email={CONTACT_EMAIL} />
        </div>
        <p className="mt-4 text-sm leading-6 text-muted">
          We typically review and respond to messages within 2 to 5 business days.
        </p>
      </div>

      <div className="mt-10 space-y-8 leading-7 text-muted">
        <section>
          <h2 className="font-heading text-2xl font-semibold text-foreground">
            Reader feedback &amp; general inquiries
          </h2>
          <p className="mt-3">
            Questions about how {SITE_NAME} works, suggestions for improving the
            reading experience, or inquiries about publishing collaboration can be
            sent to{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`${SITE_NAME} Inquiry`)}`}
              className="underline underline-offset-4 hover:text-foreground"
            >
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="font-heading text-2xl font-semibold text-foreground">
            Content &amp; typo corrections
          </h2>
          <p className="mt-3">
            If you spot a formatting error, missing paragraph, broken chapter link,
            or typo, please include:
          </p>
          <ul className="mt-3 list-disc space-y-1.5 pl-6">
            <li>The story title and chapter number</li>
            <li>The exact page URL</li>
            <li>A brief description of the issue or suggested correction</li>
          </ul>
        </section>

        <section>
          <h2 className="font-heading text-2xl font-semibold text-foreground">
            Copyright &amp; rights-holder requests
          </h2>
          <p className="mt-3">
            To submit a copyright or intellectual-property concern, email{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`${SITE_NAME} Copyright Notice`)}`}
              className="underline underline-offset-4 hover:text-foreground"
            >
              {CONTACT_EMAIL}
            </a>{" "}
            with the details outlined in our{" "}
            <Link
              href="/copyright"
              className="underline underline-offset-4 hover:text-foreground"
            >
              Copyright Policy
            </Link>
            .
          </p>
        </section>
      </div>
    </Container>
  );
}
