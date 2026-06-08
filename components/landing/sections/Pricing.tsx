import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { FAQS } from "../data";

const FEATURES = [
  "Custom website design & development",
  "Premium hosting & custom domain",
  "Ongoing maintenance & security",
  "Unlimited content edits (text & images)",
  "Local support from Preston & Aidan",
];

export function Pricing() {
  return (
    <section id="pricing" className="bg-muted/40 py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent">
            Simple, transparent pricing
          </p>
          <h2 className="mt-2 text-3xl font-bold text-foreground sm:text-4xl">
            $0 down. $150/month. Everything included.
          </h2>
          <p className="mt-4 text-muted-foreground">
            No contracts. No surprise invoices. No "starting at" asterisks.
          </p>
        </div>
        <Card className="relative mx-auto mt-12 max-w-xl overflow-hidden border-2 border-primary/20 p-8 shadow-2xl sm:p-10">
          <div className="absolute right-0 top-0 rounded-bl-xl bg-accent px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-accent-foreground">
            Most popular
          </div>
          <h3 className="text-xl font-semibold text-foreground">Website-as-a-Service</h3>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-5xl font-extrabold text-primary">$150</span>
            <span className="text-muted-foreground">/month</span>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">$0 down to get started</p>
          <ul className="mt-8 space-y-3">
            {FEATURES.map((f) => (
              <li key={f} className="flex items-start gap-3">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent/15 text-accent">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} />
                </span>
                <span className="text-sm text-foreground">{f}</span>
              </li>
            ))}
          </ul>
          <Button asChild size="lg" className="mt-8 w-full">
            <a href="#contact">Start My Site</a>
          </Button>
        </Card>

        {/* FAQ Accordion */}
        <div className="mx-auto mt-20 max-w-2xl" data-reveal>
          <h3 className="reveal-up text-center text-2xl font-bold text-foreground">
            Questions? We've got answers.
          </h3>
          <Accordion type="single" collapsible className="mt-8 w-full">
            {FAQS.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="reveal-up border-b border-border/60 transition-colors duration-200 hover:bg-muted/30"
                data-reveal
                data-reveal-delay={i * 80}
              >
                <AccordionTrigger className="px-1 py-5 text-left text-[15px] font-medium text-foreground hover:no-underline [&>svg]:shrink-1">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="px-1 pb-5 text-sm leading-relaxed text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
