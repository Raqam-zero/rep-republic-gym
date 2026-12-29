"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { ASSETS, FAQS } from "@/data/repRepublic";
import {
  BrandMarkLargeIcon,
  FaqTabIcon,
  PlusCloseIcon,
} from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import { BlurRevealText } from "@/components/BlurRevealText";

export function FaqSection() {
  return (
    <section id="faqs" className="relative z-[8] w-full bg-[#FFF569] py-20 md:py-28">
      <div className="mx-auto grid max-w-[1160px] grid-cols-1 items-start gap-12 px-4 md:px-8 lg:grid-cols-12 lg:gap-12">
        {/* Left Accordion Column */}
        <div className="lg:col-span-6">
          <Reveal>
            <div className="inline-flex items-center gap-2 text-[15px] font-medium text-[#FF4400]">
              <FaqTabIcon className="h-5 w-5" />
              <span>FAQs</span>
            </div>

            <h2 className="font-display mt-3 text-[52px] font-semibold leading-[0.95] tracking-[-0.04em] text-[#090909] md:text-[76px] lg:text-[84px]">
              <BlurRevealText text="Got" className="block" />
              <BlurRevealText text="Questions?" baseDelayMs={80} className="block" />
            </h2>
          </Reveal>

          <Accordion.Root
            type="single"
            collapsible
            className="mt-10 w-full border-t-2 border-[#090909]"
          >
            {FAQS.map((faq) => (
              <Accordion.Item
                key={faq.id}
                value={faq.id}
                className="border-b-2 border-[#090909]"
              >
                <Accordion.Header>
                  <Accordion.Trigger className="group flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left text-[18px] font-medium leading-[1.35] tracking-[-0.01em] text-[#090909] transition-colors hover:text-[#FF4400] md:text-[20px]">
                    <span>{faq.question}</span>
                    <PlusCloseIcon className="rr-faq-icon h-6 w-6 shrink-0 text-[#090909] group-hover:text-[#FF4400]" />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="rr-accordion-content overflow-hidden">
                  <div className="pb-5 pr-8 text-[15px] font-medium leading-[1.55] text-[#090909]/75 md:text-[16px]">
                    {faq.answer}
                  </div>
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </div>

        {/* Right Tall Vertical Video + Large Yellow R Mark Overlay */}
        <div className="lg:sticky lg:top-24 lg:col-span-6">
          <div className="relative aspect-[536/780] w-full overflow-hidden rounded-[12px] bg-[#5E5E5E]">
            <video
              src={ASSETS.videos.faq}
              autoPlay
              loop
              muted
              playsInline
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-[#090909]/25" />
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <BrandMarkLargeIcon className="h-[160px] w-[166px] text-[#FFF569] drop-shadow-[0_12px_28px_rgba(0,0,0,0.3)] md:h-[202px] md:w-[210px]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
