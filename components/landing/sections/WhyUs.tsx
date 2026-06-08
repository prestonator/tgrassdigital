import { Wrench, TrendingUp, MapPin } from "lucide-react";

const ITEMS = [
  {
    icon: Wrench,
    title: "Done-For-You",
    body: "We handle the domain, the hosting, the updates, and the headaches. You just run your business.",
  },
  {
    icon: TrendingUp,
    title: "Built for Results",
    body: "We don't just make it pretty. Every site is optimized to generate calls, leads, and customers.",
  },
  {
    icon: MapPin,
    title: "Local & Accessible",
    body: "No overseas support tickets. We're Oklahoma locals who actually answer the phone.",
  },
];

export function WhyUs() {
  return (
    <section id="why" className="border-y border-border bg-background py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center" data-reveal>
          <h2 className="reveal-up text-3xl font-bold text-foreground sm:text-4xl" data-reveal>
            Stop fighting with drag-and-drop website builders.
          </h2>
          <p className="reveal-up mt-4 text-muted-foreground" data-reveal data-reveal-delay="120">
            You didn't start your business to learn web design. Here's what working with us actually
            looks like.
          </p>
        </div>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {ITEMS.map(({ icon: Icon, title, body }, i) => (
            <div
              key={title}
              className="reveal-up text-left"
              data-reveal
              data-reveal-delay={i * 120}
            >
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-accent/15 text-accent transition-transform duration-300 hover:scale-110 hover:rotate-[-4deg]">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-foreground">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
