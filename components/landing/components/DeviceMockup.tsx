export function DeviceMockup() {
  return (
    <div className="relative mx-auto aspect-[5/4] w-full max-w-lg">
      {/* Laptop */}
      <div className="absolute inset-x-0 bottom-0 top-6 rounded-2xl border border-border bg-card shadow-xl">
        <div className="flex h-6 items-center gap-1.5 border-b border-border px-3">
          <span className="h-2 w-2 rounded-full bg-accent/70" />
          <span className="h-2 w-2 rounded-full bg-muted-foreground/30" />
          <span className="h-2 w-2 rounded-full bg-muted-foreground/30" />
        </div>
        <div className="p-5">
          <div className="h-3 w-24 rounded bg-primary/80" />
          <div className="mt-2 h-2 w-40 rounded bg-muted-foreground/30" />
          <div className="mt-5 grid grid-cols-3 gap-3">
            <div className="h-16 rounded-lg bg-muted" />
            <div className="h-16 rounded-lg bg-muted" />
            <div className="h-16 rounded-lg bg-muted" />
          </div>
          <div className="mt-4 flex gap-2">
            <div className="h-7 w-20 rounded-md bg-primary" />
            <div className="h-7 w-20 rounded-md border border-border" />
          </div>
        </div>
      </div>
      {/* Phone */}
      <div className="absolute -right-2 bottom-4 w-28 rotate-6 rounded-2xl border border-border bg-card p-2 shadow-2xl animate-float sm:-right-6 sm:w-36">
        <div className="rounded-xl bg-primary p-3">
          <div className="h-2 w-12 rounded bg-primary-foreground/70" />
          <div className="mt-1.5 h-1.5 w-16 rounded bg-primary-foreground/40" />
          <div className="mt-3 h-10 rounded-md bg-accent" />
          <div className="mt-2 space-y-1">
            <div className="h-1.5 w-full rounded bg-primary-foreground/30" />
            <div className="h-1.5 w-3/4 rounded bg-primary-foreground/30" />
          </div>
        </div>
      </div>
    </div>
  );
}
