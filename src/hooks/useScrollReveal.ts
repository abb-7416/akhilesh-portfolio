"use client";

import { useEffect, useRef, type RefObject } from "react";
import { getGsap, ScrollTrigger } from "@/lib/gsap";
import { useReducedMotion } from "./useReducedMotion";

type RevealOptions = {
  y?: number;
  duration?: number;
  stagger?: number;
  start?: string;
};

/**
 * Applies a fade + rise GSAP reveal to every direct child matched by
 * `selector` inside the returned ref, triggered on scroll-into-view.
 */
export function useScrollReveal<T extends HTMLElement>(
  selector: string,
  options: RevealOptions = {}
): RefObject<T | null> {
  const containerRef = useRef<T>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const targets = container.querySelectorAll<HTMLElement>(selector);
    if (targets.length === 0) return;

    const gsap = getGsap();

    if (reducedMotion) {
      gsap.set(targets, { opacity: 1, y: 0 });
      return;
    }

    gsap.set(targets, { opacity: 0, y: options.y ?? 36 });

    const tween = gsap.to(targets, {
      opacity: 1,
      y: 0,
      duration: options.duration ?? 0.8,
      stagger: options.stagger ?? 0.08,
      ease: "power3.out",
      scrollTrigger: {
        trigger: container,
        start: options.start ?? "top 78%",
        toggleActions: "play none none none",
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [selector, options.y, options.duration, options.stagger, options.start, reducedMotion]);

  return containerRef;
}

export { ScrollTrigger };
