import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const NAV_LINKS = [
  { href: "#why", label: "Why Us" },
  { href: "#work", label: "Our Work" },
  { href: "#pricing", label: "Pricing" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    lastY.current = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      const delta = y - lastY.current;
      if (Math.abs(delta) > 6) {
        if (delta > 0 && y > 80) setHidden(true);
        else if (delta < 0) setHidden(false);
        lastY.current = y;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        hidden ? "-translate-y-full opacity-0" : "translate-y-0 opacity-100"
      } ${
        scrolled
          ? "border-b border-border/60 bg-background/75 backdrop-blur-xl shadow-[0_1px_0_0_color-mix(in_oklch,var(--foreground)_4%,transparent)]"
          : "border-b border-transparent bg-background/0 backdrop-blur-0"
      }`}
    >
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between px-4 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-6 ${
          scrolled ? "h-14" : "h-20"
        }`}
      >
        <a
          href="#top"
          className="group flex items-center gap-2.5 font-semibold text-primary transition-opacity hover:opacity-80"
        >
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary font-serif-display text-base text-primary-foreground transition-transform duration-300 group-hover:rotate-[-6deg]">
            T
          </span>
          <span className="text-[15px] tracking-[-0.01em]">
            Tallgrass <span className="font-serif-display italic text-foreground/80">Digital</span>
          </span>
        </a>
        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative rounded-md px-3 py-2 text-[13px] font-medium tracking-wide text-foreground/65 transition-colors hover:text-foreground"
            >
              {l.label}
              <span className="pointer-events-none absolute inset-x-3 -bottom-0.5 h-px origin-left scale-x-0 bg-accent transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 hover:scale-x-100" />
            </a>
          ))}
          <Button asChild size="sm" className="ml-3 rounded-full px-4">
            <a href="#contact">Let&rsquo;s Chat</a>
          </Button>
        </nav>
        <button
          className="rounded-md p-2 text-foreground/80 transition-colors hover:bg-muted md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div className="border-t border-border bg-background md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-medium text-foreground/80 hover:bg-muted"
              >
                {l.label}
              </a>
            ))}
            <Button asChild size="lg" variant="outline">
              <a href="#contact" onClick={() => setOpen(false)}>
                Let's Chat
              </a>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
