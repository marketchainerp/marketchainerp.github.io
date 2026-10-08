"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Fires once when the element first enters the viewport.
 * Used sparingly (dashboard KPIs, chart draw-in) rather than on every section,
 * per the "one orchestrated moment" principle.
 */
export function useInView<T extends HTMLElement>(threshold = 0.35) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}
