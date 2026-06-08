import type { Project } from "../data";

export function BrowserFrame({ project }: { project: Project }) {
  const { palette } = project;
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
      <div className="flex items-center gap-1.5 border-b border-border bg-muted/50 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-foreground/15" />
        <span className="h-2 w-2 rounded-full bg-foreground/15" />
        <span className="h-2 w-2 rounded-full bg-foreground/15" />
        <span className="ml-3 truncate font-mono text-[10px] text-muted-foreground">
          {project.client.toLowerCase().replace(/[^a-z]+/g, "")}.com
        </span>
      </div>
      <div
        className="relative aspect-[16/10] p-5"
        style={{ backgroundColor: palette.bg, color: palette.ink }}
      >
        <div className="flex items-center justify-between text-[9px] font-semibold uppercase tracking-wider opacity-70">
          <span>{project.client.split(" ")[0]}</span>
          <span className="hidden gap-3 sm:flex">
            <span>Services</span>
            <span>About</span>
            <span>Contact</span>
          </span>
        </div>
        <div className="mt-5 max-w-[80%] text-[15px] font-bold leading-tight">
          {project.blurb.split(".")[0]}.
        </div>
        <div className="mt-3 flex gap-2">
          <span
            className="rounded-md px-2.5 py-1 text-[10px] font-semibold"
            style={{ backgroundColor: palette.accent, color: palette.bg }}
          >
            Get a quote
          </span>
          <span
            className="rounded-md border px-2.5 py-1 text-[10px] font-semibold"
            style={{ borderColor: palette.ink, opacity: 0.7 }}
          >
            Call now
          </span>
        </div>
        <div className="absolute bottom-4 right-4 grid grid-cols-3 gap-1.5 opacity-80">
          {Array.from({ length: 6 }).map((_, i) => (
            <span
              key={i}
              className="h-3 w-6 rounded-sm"
              style={{ backgroundColor: i % 2 ? palette.accent : palette.ink, opacity: 0.25 }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
