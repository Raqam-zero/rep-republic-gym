"use client";

import { useState, type FormEvent } from "react";
import * as Select from "@radix-ui/react-select";
import { GYM_CLUBS, PROGRAMS } from "@/data/repRepublic";
import { CeoCard } from "@/components/CeoCard";
import { RollingButton } from "@/components/RollingButton";
import { LocationTabIcon, VerifiedBadgeIcon } from "@/components/icons";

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
    <div className="w-full bg-[#FFF569] py-16 text-[#090909] md:py-24">
      <div className="mx-auto grid max-w-[1160px] grid-cols-1 gap-12 px-4 md:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="inline-flex items-center gap-2 text-[15px] font-medium text-[#FF4400]">
            <LocationTabIcon className="h-5 w-5" />
            <span>Get Started</span>
          </div>

          <h1 className="font-display mt-3 text-[52px] font-semibold leading-[0.95] tracking-[-0.04em] md:text-[76px]">
            Join the Republic
          </h1>

          <p className="mt-5 max-w-[400px] text-[16px] font-medium leading-[1.55] text-[#090909]/75">
            Fill out the form and one of our coaches will reach out within 24 hours to
            schedule your free 3-day trial and baseline movement assessment.
          </p>

          <div className="mt-8">
            <CeoCard label="Talk to CEO" variant="dark" />
          </div>

          <div className="mt-10 space-y-2 border-t border-[#090909]/25 pt-6 text-[14px] font-medium text-[#090909]/80">
            <div>New York, NY · Miami, FL</div>
            <div>Mon – Sun · 5:30am – 10:00pm</div>
            <div>Free 3-Day Trial — No Card Needed</div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-[12px] border border-[#090909]/30 bg-white p-6 md:p-8">
            {submitted ? (
              <div className="flex flex-col items-start gap-4 py-8">
                <VerifiedBadgeIcon className="h-10 w-10 text-[#FF4400]" />
                <h2 className="font-display text-[32px] font-semibold leading-tight">
                  You&apos;re on the list, {name || "Athlete"}.
                </h2>
                <p className="text-[16px] font-medium text-[#5E5E5E]">
                  We received your inquiry for <strong>{program}</strong> at{" "}
                  <strong>{club}</strong>. Our team will reach out within 24 hours to
                  confirm your first session.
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
        </div>
      </div>
    </div>
  );
}
