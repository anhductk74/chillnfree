import { Container } from "@/components/layout/Container";

export default function DiscoverLoading() {
  return (
    <Container className="py-12" aria-busy="true" aria-label="Loading stories">
      <div className="max-w-2xl space-y-3">
        <div className="h-3 w-32 animate-pulse rounded bg-background-secondary" />
        <div className="h-10 w-64 animate-pulse rounded bg-background-secondary" />
        <div className="h-4 w-full animate-pulse rounded bg-background-secondary" />
      </div>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 8 }, (_, index) => (
          <div key={index} aria-hidden="true">
            <div className="aspect-[2/3] animate-pulse rounded-lg bg-background-secondary" />
            <div className="mt-4 h-5 w-3/4 animate-pulse rounded bg-background-secondary" />
            <div className="mt-2 h-4 w-full animate-pulse rounded bg-background-secondary" />
            <div className="mt-2 h-3 w-1/2 animate-pulse rounded bg-background-secondary" />
          </div>
        ))}
      </div>
    </Container>
  );
}
