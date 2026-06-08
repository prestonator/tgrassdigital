"use client";

import { useRevealOnScroll } from "@/hooks/use-reveal";
import { Toaster } from "@/components/ui/sonner";
import { Nav } from "./sections/Nav";
import { Hero } from "./sections/Hero";
import { WhyUs } from "./sections/WhyUs";
import { Audience } from "./sections/Audience";
import { Portfolio } from "./sections/Portfolio";
import { StackingWork } from "./sections/StackingWork";
import { Pricing } from "./sections/Pricing";
import { Founders } from "./sections/Founders";
import { Contact } from "./sections/Contact";
import { Footer } from "./sections/Footer";

export function LandingPage() {
  const ref = useRevealOnScroll<HTMLDivElement>();
  return (
    <div ref={ref} className="min-h-screen bg-background text-foreground">
      <Nav />
      <main>
        <Hero />
        <WhyUs />
        <Audience />
        <Portfolio />
        <StackingWork />
        <Pricing />
        <Founders />
        <Contact />
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}
