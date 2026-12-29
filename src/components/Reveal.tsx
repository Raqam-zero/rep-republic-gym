"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  variant?: "up" | "down" | "scale";
  immediate?: boolean;
}

/**
 * Matches Framer's exact entrance variants extracted from the production bundle:
 * - up:    { opacity: 0, y: 40 } -> { opacity: 1, y: 0 }
 * - down:  { opacity: 0, y: -40 } -> { opacity: 1, y: 0 }
 * - scale: { opacity: 0, scale: 0.92, y: 30 } -> { opacity: 1, scale: 1, y: 0 }
 */
export function Reveal({
  children,
  className = "",
  delayMs = 0,
  variant = "up",
  immediate = false,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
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
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate]);

  const hiddenClass =
    variant === "down"
      ? "opacity-0 -translate-y-10"
      : variant === "scale"
        ? "opacity-0 scale-[0.94] translate-y-8"
        : "opacity-0 translate-y-10";

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`transition-all duration-[600ms] ease-[cubic-bezier(0.44,0,0.56,1)] will-change-[transform,opacity] ${
        visible ? "translate-y-0 scale-100 opacity-100" : hiddenClass
      } ${className}`}
    >
      {children}
    </div>
  );
}
