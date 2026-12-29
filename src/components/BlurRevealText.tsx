"use client";

import { useEffect, useRef, useState } from "react";

interface BlurRevealTextProps {
  text: string;
  className?: string;
  wordDelayMs?: number;
  baseDelayMs?: number;
  immediate?: boolean;
}

/**
 * Matches Framer's exact word-by-word text effect:
 * { filter: "blur(10px)", opacity: 0.001, y: 10 } -> { filter: "blur(0px)", opacity: 1, y: 0 }
 */
export function BlurRevealText({
  text,
  className = "",
  wordDelayMs = 60,
  baseDelayMs = 0,
  immediate = false,
}: BlurRevealTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (immediate) {
      const id = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(id);
    }
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -20px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate]);

  const words = text.split(" ");

  return (
    <span ref={ref} className={className}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          style={{
            transitionDelay: `${baseDelayMs + idx * wordDelayMs}ms`,
          }}
          className={`inline-block transition-all duration-[550ms] ease-[cubic-bezier(0.44,0,0.56,1)] will-change-[transform,opacity,filter] ${
            visible
              ? "translate-y-0 opacity-100 blur-0"
              : "translate-y-[10px] opacity-0 blur-[10px]"
          }`}
        >
          {word}
          {idx < words.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </span>
  );
}
