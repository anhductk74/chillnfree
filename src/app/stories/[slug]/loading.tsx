import { Container } from "@/components/layout/Container";

export default function StoryLoading() {
  return (
    <Container className="py-10 md:py-14" aria-busy="true" aria-label="Loading">
      <div className="mb-8 h-3 w-48 animate-pulse rounded bg-background-secondary" />
      <div className="mx-auto max-w-[720px] space-y-5">
        <div className="h-3 w-28 animate-pulse rounded bg-background-secondary" />
        <div className="h-10 w-3/4 animate-pulse rounded bg-background-secondary" />
        <div className="h-4 w-1/2 animate-pulse rounded bg-background-secondary" />
        <div className="border-t border-border pt-6 space-y-3">
          <div className="h-4 w-full animate-pulse rounded bg-background-secondary" />
          <div className="h-4 w-11/12 animate-pulse rounded bg-background-secondary" />
          <div className="h-4 w-full animate-pulse rounded bg-background-secondary" />
          <div className="h-4 w-10/12 animate-pulse rounded bg-background-secondary" />
          <div className="h-4 w-full animate-pulse rounded bg-background-secondary" />
          <div className="h-4 w-4/5 animate-pulse rounded bg-background-secondary" />
        </div>
      </div>
    </Container>
  );
}
