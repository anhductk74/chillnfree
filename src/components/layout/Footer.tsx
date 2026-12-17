import Link from "next/link";
import { Container } from "./Container";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background-secondary">
      <Container className="grid gap-8 py-10 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <Link href="/" className="font-heading text-xl font-semibold text-primary">
            ChillN<span className="text-accent">Free</span>Story
          </Link>
          <p className="mt-3 max-w-md text-sm leading-6 text-muted">
            Discover serialized fiction and read one chapter at a time.
          </p>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted" aria-label="Footer navigation">
          <Link href="/about" className="hover:text-foreground">About Us</Link>
          <Link href="/contact" className="hover:text-foreground">Contact</Link>
          <Link href="/privacy-policy" className="hover:text-foreground">Privacy Policy</Link>
          <Link href="/terms-of-service" className="hover:text-foreground">Terms of Service</Link>
          <Link href="/copyright" className="hover:text-foreground">Copyright</Link>
        </nav>
        <p className="text-xs text-muted md:col-span-2">
          © ChillNFreeStory. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
