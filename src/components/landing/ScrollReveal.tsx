"use client";

import React, { useEffect, useRef } from "react";

export interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

/**
 * ScrollReveal — P1.4 Progressive Scroll Reveal Component.
 *
 * Implements strict progressive enhancement:
 * - During SSR and initial client hydration, content renders 100% visible with NO hidden classes.
 * - Adds hidden/animating state (reveal--pending) strictly on the client AFTER verifying:
 *   1. Window and DOM are ready.
 *   2. IntersectionObserver is supported in the browser.
 *   3. User has NOT requested prefers-reduced-motion.
 * - When visible, transitions smoothly into place, permanently unobserves the element,
 *   and properly disconnects on unmount.
 */
export function ScrollReveal({ children, className = "", delayMs = 0 }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 1. Accessibility and capability checks
    if (typeof window === "undefined") return;
    if (!("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const element = ref.current;
    if (!element) return;

    // 2. Client-only activation: mark as pending entrance animation
    element.classList.add("reveal--pending");
    if (delayMs > 0) {
      element.style.transitionDelay = `${delayMs}ms`;
    }

    // 3. One-time entrance observation
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal--visible");
            entry.target.classList.remove("reveal--pending");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(element);

    // 4. Cleanup
    return () => {
      observer.disconnect();
    };
  }, [delayMs]);

  // Initial SSR & hydration markup contains no hidden classes
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
