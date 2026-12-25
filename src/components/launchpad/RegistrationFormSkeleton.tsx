export function RegistrationFormSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading registration form"
      className="rounded-xl border border-border/80 bg-card p-4 sm:p-7"
    >
      <span className="sr-only">Loading registration form...</span>
      <div className="animate-pulse motion-reduce:animate-none">
        <div className="h-3 w-28 rounded bg-muted-foreground/10" />
        <div className="mt-3 h-6 w-64 max-w-full rounded bg-muted-foreground/10" />
        <div className="mt-3 h-4 w-80 max-w-full rounded bg-muted-foreground/10" />

        <div className="mt-7 grid gap-2 rounded-lg border border-border/80 p-1 min-[420px]:grid-cols-2">
          <div className="h-14 rounded-md bg-muted-foreground/10" />
          <div className="h-14 rounded-md bg-muted-foreground/10" />
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="min-w-0">
              <div className="h-4 w-28 rounded bg-muted-foreground/10" />
              <div className="mt-2 h-11 w-full rounded-lg bg-muted-foreground/10" />
            </div>
          ))}
        </div>

        <div className="mt-6 h-4 w-32 rounded bg-muted-foreground/10" />
        <div className="mt-2 h-28 w-full rounded-lg bg-muted-foreground/10" />

        <div className="mt-6 h-4 w-36 rounded bg-muted-foreground/10" />
        <div className="mt-2 h-24 w-full rounded-lg bg-muted-foreground/10" />

        <div className="mt-6 h-12 w-full rounded-lg bg-muted-foreground/15" />
      </div>
    </div>
  );
}
