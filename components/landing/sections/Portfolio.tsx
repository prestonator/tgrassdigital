import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BrowserFrame } from "../components/BrowserFrame";
import { PROJECTS } from "../data";

export function Portfolio() {
  return (
    <section id="work" className="relative border-y border-border bg-background py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-accent">
              <span className="h-px w-8 bg-accent" />
              Recent work
            </p>
            <h2 className="mt-3 text-4xl font-bold text-foreground sm:text-5xl">
              A few sites we're{" "}
              <span className="font-serif-display italic text-accent">proud of.</span>
            </h2>
          </div>
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-2 md:gap-x-12 md:gap-y-16">
          {PROJECTS.map((p, i) => (
            <article
              key={p.num}
              className={`reveal-up group flex flex-col gap-5 ${i % 2 === 1 ? "md:mt-16" : ""}`}
              data-reveal
              data-reveal-delay={(i % 2) * 120}
            >
              <div className="hover-lift overflow-hidden rounded-xl">
                <BrowserFrame project={p} />
              </div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    <span className="font-mono text-accent">{p.num}</span>
                    <span className="h-px w-6 bg-border" />
                    <span>{p.category}</span>
                  </div>
                  <h3 className="mt-2 text-xl font-semibold text-foreground">{p.client}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{p.blurb}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-border px-2.5 py-0.5 text-[11px] text-muted-foreground"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="shrink-0 text-right">
                  <div className="font-serif-display text-3xl leading-none text-accent">
                    {p.metric}
                  </div>
                  <div className="mt-1 max-w-[8rem] text-[10px] uppercase tracking-wider text-muted-foreground">
                    {p.metricLabel}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center gap-4 rounded-2xl p-8 text-center sm:flex-row sm:justify-center sm:text-left">
          <Button asChild variant="outline">
            <a href="#contact" className="inline-flex items-center gap-2">
              Start your project <ArrowUpRight className="h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
