export default function Loading() {
  return (
    <div role="status" aria-label="Loading page" className="min-h-screen bg-background text-foreground">
      <span className="sr-only">Loading page...</span>
      <div className="fixed inset-x-0 top-0 z-50 border-b border-border/70 bg-background">
        <div className="container-narrow flex h-16 items-center">
          <div className="h-9 w-32 animate-pulse rounded bg-muted-foreground/10 motion-reduce:animate-none" />
        </div>
      </div>
      <main className="pb-20 pt-32 md:pt-40">
        <div className="container-narrow animate-pulse motion-reduce:animate-none">
          <div className="h-3 w-36 rounded bg-muted-foreground/10" />
          <div className="mt-5 h-12 w-full max-w-2xl rounded bg-muted-foreground/10 sm:h-16" />
          <div className="mt-3 h-12 w-4/5 max-w-xl rounded bg-muted-foreground/10 sm:h-16" />
          <div className="mt-6 h-5 w-full max-w-xl rounded bg-muted-foreground/10" />
          <div className="mt-3 h-5 w-3/4 max-w-md rounded bg-muted-foreground/10" />
          <div className="mt-8 flex flex-wrap gap-3">
            <div className="h-12 w-44 rounded-lg bg-muted-foreground/15" />
            <div className="h-12 w-44 rounded-lg bg-muted-foreground/10" />
          </div>
          <div className="mt-12 h-56 w-full rounded-3xl bg-muted-foreground/10 md:h-72" />
        </div>
      </main>
    </div>
  );
}
