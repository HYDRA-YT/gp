"use client";

import { useEffect, useRef, useState } from "react";

interface UseRevealOptions {
  threshold?: number;
  margin?: string;
  once?: boolean;
}

export function useReveal(options: UseRevealOptions = {}) {
  const { threshold = 0.1, margin = "-50px", once = true } = options;
  const ref = useRef<HTMLDivElement>(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || isRevealed) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsRevealed(true);
          if (once) {
            observer.unobserve(el);
          }
        } else if (!once) {
          setIsRevealed(false);
        }
      },
      { threshold, rootMargin: margin }
    );

    // Small delay to ensure DOM is ready
    const timer = setTimeout(() => {
      observer.observe(el);
    }, 100);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [threshold, margin, once, isRevealed]);

  return { ref, isRevealed };
}
