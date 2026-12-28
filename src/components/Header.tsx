"use client";

import { useState } from "react";
import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import { BrandWordmarkIcon, PlusCloseIcon } from "@/components/icons";
import { RollingButton, RollingNavLink } from "@/components/RollingButton";

const NAV_ITEMS = [
  { label: "About", href: "/about" },
  { label: "Our Gyms", href: "/gym-clubs" },
  { label: "Blog", href: "/blog" },
  { label: "Testimonials", href: "/#testimonials" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 h-16 w-full bg-[#FFF569] text-[#090909]">
      <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between px-4 md:px-8 lg:px-10">
        {/* Left Brand Wordmark */}
        <Link
          href="/"
          aria-label="Rep Republic Home"
          className="inline-flex items-center text-[#090909] transition-opacity hover:opacity-80"
        >
          <BrandWordmarkIcon className="h-6 w-[172px]" />
        </Link>

        {/* Center Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-10 lg:flex">
          {NAV_ITEMS.map((item) => (
            <RollingNavLink
              key={item.label}
              href={item.href}
              className="text-[#090909]"
            >
              {item.label}
            </RollingNavLink>
          ))}
        </nav>

        {/* Right Desktop CTA */}
        <div className="hidden lg:block">
          <RollingButton href="/contact" variant="primary" className="h-11 px-7">
            Get Started
          </RollingButton>
        </div>

        {/* Mobile / Tablet Hamburger (Radix Dialog) */}
        <div className="lg:hidden">
          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger asChild>
              <button
                type="button"
                aria-label="Open navigation menu"
                className="flex h-10 w-10 flex-col items-center justify-center gap-2 rounded-[6px] text-[#090909]"
              >
                <span className="block h-[2px] w-6 bg-[#090909] transition-transform" />
                <span className="block h-[2px] w-6 bg-[#090909] transition-transform" />
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs" />
              <Dialog.Content className="fixed inset-x-0 top-0 z-50 flex flex-col bg-[#FFF569] p-5 pb-8 text-[#090909] shadow-2xl focus:outline-none">
                <Dialog.Title className="sr-only">Navigation Menu</Dialog.Title>
                <div className="flex items-center justify-between pb-6">
                  <Link
                    href="/"
                    onClick={() => setOpen(false)}
                    aria-label="Rep Republic Home"
                    className="inline-flex items-center text-[#090909]"
                  >
                    <BrandWordmarkIcon className="h-6 w-[172px]" />
                  </Link>
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      aria-label="Close navigation menu"
                      className="flex h-10 w-10 items-center justify-center rounded-[6px] text-[#090909]"
                    >
                      <PlusCloseIcon className="h-6 w-6" />
                    </button>
                  </Dialog.Close>
                </div>

                <nav className="flex flex-col gap-5 border-t border-[#090909]/20 pt-6">
                  {NAV_ITEMS.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="font-display text-[32px] font-semibold leading-tight tracking-[-0.03em] text-[#090909] transition-colors hover:text-[#FF4400]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>

                <div className="mt-8">
                  <RollingButton
                    href="/contact"
                    variant="primary"
                    onClick={() => setOpen(false)}
                    className="w-full py-3.5 text-[16px]"
                  >
                    Get Started
                  </RollingButton>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
