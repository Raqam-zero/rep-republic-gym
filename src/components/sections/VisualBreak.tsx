"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import type { MediaAsset } from "@/data/repRepublic";

interface VisualBreakImageProps {
  image: MediaAsset;
  className?: string;
}

export function VisualBreakImage({ image, className = "" }: VisualBreakImageProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const media = mediaRef.current;
    if (!section || !media) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      if (rect.bottom < -100 || rect.top > vh + 100) return;
      const progress = (vh - rect.top) / (vh + rect.height);
      const offset = (progress - 0.5) * 64;
      media.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.12)`;
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`relative w-full overflow-hidden bg-[#090909] ${className}`}
    >
      <div className="relative h-[56vh] min-h-[420px] max-h-[820px] w-full overflow-hidden md:h-[78vh]">
        <div
          ref={mediaRef}
          className="h-full w-full will-change-transform"
          style={{ transform: "scale(1.12)" }}
        >
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="100vw"
            className="h-full w-full object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}

interface VisualBreakVideoProps {
  src: string;
  label: string;
}

export function VisualBreakVideo({ src, label }: VisualBreakVideoProps) {
  return (
    <section aria-label={label} className="relative w-full overflow-hidden bg-[#090909]">
      <div className="relative h-[56vh] min-h-[420px] max-h-[820px] w-full md:h-[78vh]">
        <video
          src={src}
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover object-center"
        />
      </div>
    </section>
  );
}
