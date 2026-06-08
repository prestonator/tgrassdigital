import { Home, Briefcase, HeartHandshake } from "lucide-react";
import { Card } from "@/components/ui/card";

const CARDS = [
  {
    icon: Home,
    title: "Home Services",
    body: "Plumbers, HVAC, electricians, roofers, and contractors who need the phone to ring.",
  },
  {
    icon: Briefcase,
    title: "Professional Services",
    body: "Law firms, accountants, consultants, and clinics that need to look the part online.",
  },
  {
    icon: HeartHandshake,
    title: "Communities",
    body: "Churches, non-profits, and local organizations who need a simple, dependable home online.",
  },
];

export function Audience() {
  return (
    <section className="bg-muted/40 py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent">Who we serve</p>
          <h2 className="mt-2 text-3xl font-bold text-foreground sm:text-4xl">
            Proudly partnering with local Oklahoma businesses.
          </h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {CARDS.map(({ icon: Icon, title, body }, i) => (
            <Card
              key={title}
              className="reveal-up hover-lift p-6 hover:shadow-xl"
              data-reveal
              data-reveal-delay={i * 120}
            >
              <div className="grid h-11 w-11 place-items-center rounded-lg bg-primary text-primary-foreground">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
