import Link from "next/link";
import { Container } from "@/components/layout/Container";

export default function NotFound() {
  return (
    <Container className="py-20 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
        404
      </p>
      <h1 className="mt-3 font-heading text-4xl font-semibold">Page not found</h1>
      <p className="mx-auto mt-4 max-w-lg text-muted">
        The requested story or chapter is not available. It may have moved or
        is not currently published.
      </p>
      <Link
        href="/discover"
        className="mt-7 inline-flex h-12 items-center rounded-md bg-primary px-6 font-semibold text-white"
      >
        Browse published stories
      </Link>
    </Container>
  );
}
