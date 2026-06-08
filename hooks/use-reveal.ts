import { useEffect, useRef } from "react";

/**
 * Adds an IntersectionObserver to children with `.reveal*` classes inside the
 * returned ref. On intersect, appends `is-visible` to trigger CSS transitions.
 * Honors `prefers-reduced-motion` via the CSS layer.
 */
export function useRevealOnScroll<T extends HTMLElement = HTMLElement>(
  selector = "[data-reveal]",
  options: IntersectionObserverInit = { threshold: 0.12, rootMargin: "0px 0px -10% 0px" },
) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || typeof IntersectionObserver === "undefined") return;

    const targets = Array.from(root.querySelectorAll<HTMLElement>(selector));
    targets.forEach((el) => {
      const delay = el.dataset.revealDelay;
      if (delay) el.style.transitionDelay = `${delay}ms`;
    });

    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      }
    }, options);

    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [selector, options]);

  return ref;
}
