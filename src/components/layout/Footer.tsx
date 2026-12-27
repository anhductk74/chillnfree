import Link from "next/link";
import { Container } from "./Container";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background-secondary">
      <Container className="py-12">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Link href="/" className="font-heading text-xl font-semibold text-primary">
              ChillN<span className="text-accent">Free</span>Story
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-6 text-muted">
              An independent reading platform for serialized English fiction.
              Browse stories, read chapter by chapter, and pick up where you left
              off—free and without sign-in.
            </p>
            <p className="mt-4 text-sm text-muted">
              Contact:{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="underline decoration-border underline-offset-4 hover:text-foreground"
              >
                {CONTACT_EMAIL}
              </a>
            </p>
          </div>

          <nav aria-label="Explore navigation">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-foreground">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              <li>
                <Link href="/" className="hover:text-foreground">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/discover" className="hover:text-foreground">
                  Discover Stories
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-foreground">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-foreground">
                  Contact
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Policy navigation">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-foreground">
              Policies
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              <li>
                <Link href="/privacy-policy" className="hover:text-foreground">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service" className="hover:text-foreground">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/copyright" className="hover:text-foreground">
                  Copyright Policy
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <p className="mt-10 border-t border-border pt-6 text-xs text-muted">
          © 2026 {SITE_NAME}. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
