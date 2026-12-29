"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { OrangeTicker, YellowTrialTicker } from "@/components/Ticker";
import { RollingNavLink } from "@/components/RollingButton";

const FOOTER_LINKS = [
  { label: "About", href: "/about" },
  { label: "Programs", href: "/#programs" },
  { label: "Testimonials", href: "/#testimonials" },
  { label: "Locations", href: "/gym-clubs" },
  { label: "Gallery", href: "/about#gallery" },
];

export function Footer() {
  const [utcTime, setUtcTime] = useState<string>("12:00 PM");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const formatted = now.toLocaleTimeString("en-US", {
        timeZone: "UTC",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      });
      setUtcTime(formatted);
    };
    updateClock();
    const timer = setInterval(updateClock, 30_000);
    return () => clearInterval(timer);
  }, []);

  return (
    <footer className="relative z-20 w-full overflow-hidden">
      <OrangeTicker />
      <YellowTrialTicker />

      <div className="bg-[#FF4400] text-[#FFF569]">
        <div className="mx-auto max-w-[1440px] px-4 pt-10 pb-6 md:px-8 lg:px-10">
          {/* Upper Footer: Giant Wordmark + Vertical Nav Links */}
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <Link href="/" className="block min-w-0 flex-1" aria-label="Rep Republic Home">
              <div className="font-display flex items-baseline whitespace-nowrap text-[clamp(44px,11vw,164px)] font-bold leading-[0.88] tracking-[-0.045em] text-[#FFF569]">
                <span>REP</span>
                <span className="mx-[0.02em] inline-block -translate-y-[0.38em] text-[0.52em] font-semibold">
                  ®
                </span>
                <span>REPUBLIC</span>
              </div>
            </Link>

            <nav
              aria-label="Footer Navigation"
              className="flex flex-row flex-wrap gap-x-6 gap-y-2 lg:flex-col lg:items-end lg:gap-1"
            >
              {FOOTER_LINKS.map((link) => (
                <RollingNavLink
                  key={link.label}
                  href={link.href}
                  className="text-[15px] font-medium text-[#FFF569]"
                >
                  {link.label}
                </RollingNavLink>
              ))}
            </nav>
          </div>

          {/* Bottom Legal & Live Clock Row */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#FFF569]/20 pt-5 text-[14px] font-medium text-[#FFF569]/95 md:text-[15px]">
            <span>Rep Republic Club</span>
            <Link href="/privacy" className="transition-opacity hover:opacity-75">
              Privacy Policy
            </Link>
            <span>© 2026 All rights reserved</span>
            <span>Based in NYC</span>
            <span className="font-semibold tabular-nums">
              {utcTime} UTC
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
