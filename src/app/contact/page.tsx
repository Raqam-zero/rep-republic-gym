"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import * as Select from "@radix-ui/react-select";
import { ASSETS, GYM_CLUBS, PROGRAMS, SUBPAGE_ASSETS } from "@/data/repRepublic";
import { OrangeTicker } from "@/components/Ticker";
import { VisualBreakImage } from "@/components/sections/VisualBreak";
import { FaqSection } from "@/components/sections/FaqSection";
import { RollingButton } from "@/components/RollingButton";
import { Reveal } from "@/components/Reveal";
import { BlurRevealText } from "@/components/BlurRevealText";
import {
  ClockDuotoneIcon,
  EnvelopeDuotoneIcon,
  MapPinDuotoneIcon,
  PhoneDuotoneIcon,
  VerifiedBadgeIcon,
} from "@/components/icons";

const CONTACT_CARDS = [
  {
    number: "01",
    label: "Phone",
    value: "+1 (555) 874-2200",
    href: "tel:+15558742200",
    icon: "phone" as const,
  },
  {
    number: "02",
    label: "Email",
    value: "hello@reprepublic.com",
    href: "mailto:hello@reprepublic.com",
    icon: "email" as const,
  },
  {
    number: "03",
    label: "Main Location",
    value: "110 Rep Republic Blvd, Downtown Hub",
    href: "/gym-clubs",
    icon: "location" as const,
  },
  {
    number: "04",
    label: "Hours",
    value: "Mon – Sun 5:30am - 10pm",
    href: "/gym-clubs",
    icon: "hours" as const,
  },
];

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [club, setClub] = useState(GYM_CLUBS[0].name);
  const [program, setProgram] = useState(PROGRAMS[0].title);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="w-full bg-[#FFF569] text-[#090909]">
      {/* Sticky Barbell Hero — stays pinned as Contact section slides over it */}
      <section className="sticky top-16 z-[1] h-[495px] w-full overflow-clip bg-[#090909]">
        <Image
          src={SUBPAGE_ASSETS.contactHero.src}
          alt={SUBPAGE_ASSETS.contactHero.alt}
          width={SUBPAGE_ASSETS.contactHero.width}
          height={SUBPAGE_ASSETS.contactHero.height}
          priority
          sizes="100vw"
          className="h-full w-full object-cover object-center"
        />
      </section>

      <OrangeTicker />

      {/* Get In Touch + Giant LET'S GET YOU STARTED (slides over Hero) */}
      <section className="relative z-[6] w-full bg-[#FFF569]">
        <div className="mx-auto max-w-[1160px] px-4 py-20 md:px-8 md:py-24">
          <Reveal variant="down" immediate>
            <div className="inline-flex items-center gap-2 text-[15px] font-medium text-[#FF4400]">
              <PhoneDuotoneIcon className="h-5 w-5" />
              <span>Get In Touch</span>
            </div>

            <h1 className="font-display mt-3 text-[54px] font-bold uppercase leading-[0.88] tracking-[-0.045em] md:text-[108px] lg:text-[144px]">
              <span className="block text-[#090909]">
                <BlurRevealText immediate text="LET'S" />
              </span>
              <span className="block text-[#090909]">
                <BlurRevealText immediate baseDelayMs={80} text="GET YOU" />
              </span>
              <span className="block text-[#FF4400]">
                <BlurRevealText immediate baseDelayMs={160} text="STARTED" />
              </span>
            </h1>
          </Reveal>

          {/* 2x2 Yellow Bordered Contact Cards (01-04) */}
          <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">
            {CONTACT_CARDS.map((card, idx) => (
              <Reveal key={card.number} variant="scale" delayMs={idx * 60}>
                <a
                  href={card.href}
                  className="group flex flex-col justify-between rounded-[10px] border border-[#090909]/30 bg-[#FFF569] p-6 transition-colors duration-200 hover:border-[#090909] hover:bg-white md:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[#FF4400]">
                      {card.icon === "phone" && <PhoneDuotoneIcon className="h-7 w-7" />}
                      {card.icon === "email" && <EnvelopeDuotoneIcon className="h-7 w-7" />}
                      {card.icon === "location" && <MapPinDuotoneIcon className="h-7 w-7" />}
                      {card.icon === "hours" && <ClockDuotoneIcon className="h-7 w-7" />}
                    </span>
                    <span className="text-[15px] font-medium text-[#FF4400]">
                      {card.number}
                    </span>
                  </div>

                  <div className="mt-6">
                    <div className="text-[15px] font-medium text-[#090909]/65">
                      {card.label}
                    </div>
                    <div className="font-display mt-1.5 text-[24px] font-semibold leading-tight tracking-[-0.02em] text-[#090909] md:text-[28px]">
                      {card.value}
                    </div>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>

          {/* Interactive Free 3-Day Trial Form */}
          <Reveal>
            <div className="mt-12 rounded-[12px] border border-[#090909]/30 bg-white p-6 md:p-10">
              {submitted ? (
                <div className="flex flex-col items-start gap-4 py-6">
                  <VerifiedBadgeIcon className="h-10 w-10 text-[#FF4400]" />
                  <h2 className="font-display text-[32px] font-semibold leading-tight">
                    You&apos;re on the list, {name || "Athlete"}.
                  </h2>
                  <p className="text-[16px] font-medium text-[#5E5E5E]">
                    We received your inquiry for <strong>{program}</strong> at{" "}
                    <strong>{club}</strong>. One of our coaches will reach out within 24
                    hours to confirm your free 3-day trial.
                  </p>
                  <RollingButton
                    onClick={() => setSubmitted(false)}
                    variant="dark"
                    className="mt-2 h-11 px-6"
                  >
                    Submit Another Request
                  </RollingButton>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="mb-4">
                    <h2 className="font-display text-[32px] font-semibold leading-tight tracking-[-0.03em]">
                      Book Your Free 3-Day Trial
                    </h2>
                    <p className="mt-1 text-[15px] font-medium text-[#5E5E5E]">
                      No card needed. We&apos;ll reach out within 24 hours to get you set up.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[14px] font-semibold text-[#090909]"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Alex Morgan"
                        className="mt-1.5 w-full rounded-[8px] border border-[#090909]/25 bg-[#FCFCFC] px-4 py-3 text-[15px] font-medium text-[#090909] outline-none focus:border-[#FF4400]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[14px] font-semibold text-[#090909]"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="alex@example.com"
                        className="mt-1.5 w-full rounded-[8px] border border-[#090909]/25 bg-[#FCFCFC] px-4 py-3 text-[15px] font-medium text-[#090909] outline-none focus:border-[#FF4400]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <span className="block text-[14px] font-semibold text-[#090909]">
                        Preferred Gym Club
                      </span>
                      <Select.Root value={club} onValueChange={setClub}>
                        <Select.Trigger
                          aria-label="Preferred Gym Club"
                          className="mt-1.5 flex w-full items-center justify-between rounded-[8px] border border-[#090909]/25 bg-[#FCFCFC] px-4 py-3 text-[15px] font-medium text-[#090909] outline-none focus:border-[#FF4400]"
                        >
                          <Select.Value />
                          <Select.Icon className="text-[#5E5E5E]">▾</Select.Icon>
                        </Select.Trigger>
                        <Select.Portal>
                          <Select.Content className="z-50 overflow-hidden rounded-[8px] border border-[#090909]/25 bg-white shadow-xl">
                            <Select.Viewport className="p-1">
                              {GYM_CLUBS.map((c) => (
                                <Select.Item
                                  key={c.slug}
                                  value={c.name}
                                  className="cursor-pointer rounded-[6px] px-3 py-2 text-[14px] font-medium text-[#090909] outline-none data-[highlighted]:bg-[#FFF569]"
                                >
                                  <Select.ItemText>{c.name}</Select.ItemText>
                                </Select.Item>
                              ))}
                            </Select.Viewport>
                          </Select.Content>
                        </Select.Portal>
                      </Select.Root>
                    </div>

                    <div>
                      <span className="block text-[14px] font-semibold text-[#090909]">
                        Program Interest
                      </span>
                      <Select.Root value={program} onValueChange={setProgram}>
                        <Select.Trigger
                          aria-label="Program Interest"
                          className="mt-1.5 flex w-full items-center justify-between rounded-[8px] border border-[#090909]/25 bg-[#FCFCFC] px-4 py-3 text-[15px] font-medium text-[#090909] outline-none focus:border-[#FF4400]"
                        >
                          <Select.Value />
                          <Select.Icon className="text-[#5E5E5E]">▾</Select.Icon>
                        </Select.Trigger>
                        <Select.Portal>
                          <Select.Content className="z-50 overflow-hidden rounded-[8px] border border-[#090909]/25 bg-white shadow-xl">
                            <Select.Viewport className="p-1">
                              {PROGRAMS.map((p) => (
                                <Select.Item
                                  key={p.id}
                                  value={p.title}
                                  className="cursor-pointer rounded-[6px] px-3 py-2 text-[14px] font-medium text-[#090909] outline-none data-[highlighted]:bg-[#FFF569]"
                                >
                                  <Select.ItemText>{p.title}</Select.ItemText>
                                </Select.Item>
                              ))}
                            </Select.Viewport>
                          </Select.Content>
                        </Select.Portal>
                      </Select.Root>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[14px] font-semibold text-[#090909]"
                    >
                      Goals &amp; Notes
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your fitness goals or any questions..."
                      className="mt-1.5 w-full rounded-[8px] border border-[#090909]/25 bg-[#FCFCFC] px-4 py-3 text-[15px] font-medium text-[#090909] outline-none focus:border-[#FF4400]"
                    />
                  </div>

                  <RollingButton type="submit" variant="primary" className="h-12 w-full">
                    Claim Free 3-Day Trial
                  </RollingButton>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Sticky Sled Push Break -> FAQs slides over it */}
      <VisualBreakImage image={ASSETS.breakSled} />
      <OrangeTicker />
      <FaqSection />

      {/* Sticky Team Huddle Break -> Footer slides over it */}
      <VisualBreakImage image={SUBPAGE_ASSETS.contactBottomBreak} />
    </div>
  );
}
