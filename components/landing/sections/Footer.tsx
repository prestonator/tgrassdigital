import { BRAND } from "../data";

const NAV_LINKS = [
  { href: "#why", label: "Why Us" },
  { href: "#work", label: "Our Work" },
  { href: "#pricing", label: "Pricing" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-end">
          {/* Brand & tagline */}
          <div className="max-w-sm">
            <a
              href="#top"
              className="group inline-flex items-center gap-2 font-bold text-primary transition-opacity hover:opacity-80"
            >
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-primary-foreground transition-transform duration-300 group-hover:rotate-[-6deg]">
                T
              </span>
              <span className="text-base tracking-tight">{BRAND}</span>
            </a>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Oklahoma web design & development for local businesses. Built by two humans, not an
              agency.
            </p>
          </div>

          {/* Navigation */}
          <nav className="flex flex-wrap gap-x-8 gap-y-3">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-muted-foreground underline-grow transition-colors hover:text-foreground"
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} {BRAND}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="mailto:hello@tallgrass.studio"
              className="text-xs text-muted-foreground underline-grow transition-colors hover:text-foreground"
            >
              hello@tallgrass.studio
            </a>
            <span className="hidden h-3 w-px bg-border sm:block" />
            <span className="text-xs text-muted-foreground">Proudly based in Oklahoma</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
