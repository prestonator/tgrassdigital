import React, { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { DeviceMockup } from "../components/DeviceMockup";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const containerRef = useRef(null);

  useEffect(() => {
    // gsap.context() ensures all animations are scoped to this component
    // and easily cleaned up when the component unmounts.
    let ctx = gsap.context(() => {
      // 1. HERO TEXT STAGGER REVEAL
      gsap.from(".hero-text", {
        y: 80,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: "power4.out",
        delay: 0.2,
      });

      // 2. HERO 3D BROWSER BREAKDOWN ON SCROLL
      const heroScrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: ".hero-section",
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      heroScrollTl
        .to(".layer-base", { rotateX: 25, rotateY: -15, rotateZ: 5, z: -50, opacity: 0.8 }, 0)
        .to(".layer-ui", { rotateX: 25, rotateY: -15, rotateZ: 5, z: 80, x: -20, y: -20 }, 0)
        .to(".layer-content", { rotateX: 25, rotateY: -15, rotateZ: 5, z: 150, x: 40, y: -40 }, 0);

    }, containerRef);

    return () => ctx.revert(); // Cleanup GSAP animations
  }, []);

  return (
    <section
      ref={containerRef}
      id="top"
      className="hero-section max-w-7xl mx-auto px-6 py-20 lg:py-32 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[80vh]"
    >
      <div className="pr-12">
        {/* Staggered Text Reveal */}
        <div className="overflow-hidden">
          <h1 className="hero-text text-5xl lg:text-7xl font-extrabold tracking-tight leading-tight">
            Websites that
          </h1>
        </div>
        <div className="overflow-hidden">
          <h1 className="hero-text text-5xl lg:text-7xl font-extrabold tracking-tight leading-tight text-orange-400 italic">
            work as hard
          </h1>
        </div>
        <div className="overflow-hidden">
          <h1 className="hero-text text-5xl lg:text-7xl font-extrabold tracking-tight leading-tight">
            as your
          </h1>
        </div>
        <div className="overflow-hidden">
          <h1 className="hero-text text-5xl lg:text-7xl font-extrabold tracking-tight leading-tight mb-6">
            business does.
          </h1>
        </div>

        <p className="hero-text text-lg text-slate-500 mb-10 max-w-lg">
          If your website isn't bringing you business, it's costing you business. We build sites
          that change that.
        </p>

        <div className="hero-text flex gap-4">
          <Button asChild size="lg">
            <a href="#work">See our work</a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href="#contact">Book a 15-min chat →</a>
          </Button>
        </div>
      </div>

      {/* 3D Scroll Breakdown Browser */}
      {/* Note: React inline styles are used here for standard CSS 3D properties not natively mapped to basic Tailwind utility classes */}
      <div
        className="relative w-full h-[400px]"
        style={{ perspective: "1200px", transformStyle: "preserve-3d" }}
      >
        {/* Base Browser Frame */}
        <div
          className="layer-base absolute inset-0 rounded-xl flex flex-col bg-white shadow-[0_25px_50px_-12px_rgba(0,0,0,0.15)] border border-gray-200"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div className="h-12 border-b border-gray-100 flex items-center px-4 gap-2">
            <div className="w-3 h-3 rounded-full bg-gray-300"></div>
            <div className="w-3 h-3 rounded-full bg-gray-300"></div>
            <div className="w-3 h-3 rounded-full bg-gray-300"></div>
          </div>
          <div className="p-8 grid grid-cols-3 gap-6 h-full">
            <div className="bg-gray-100 rounded-lg col-span-2"></div>
            <div className="bg-gray-100 rounded-lg"></div>
          </div>
        </div>

        {/* Floating UI Elements */}
        <div
          className="layer-ui absolute inset-0 pointer-events-none p-5"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div className="w-1/2 h-8 bg-slate-800 rounded mb-4 mt-12"></div>
          <div className="w-3/4 h-4 bg-gray-200 rounded mb-2"></div>
          <div className="w-2/3 h-4 bg-gray-200 rounded"></div>
        </div>

        {/* Pop-out Graphic Layer */}
        <div
          className="layer-content absolute inset-0 pointer-events-none flex justify-end items-end p-5"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div className="w-48 h-32 bg-slate-900 rounded-xl shadow-2xl flex flex-col p-4 border border-slate-700 relative z-50">
            <div className="w-1/2 h-4 bg-orange-400 rounded mb-auto"></div>
            <div className="w-full h-8 bg-slate-700 rounded mt-2"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
