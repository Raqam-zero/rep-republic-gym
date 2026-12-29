import Image from "next/image";
import { TESTIMONIALS } from "@/data/repRepublic";
import { HeartTabIcon, QuoteFillIcon, VerifiedBadgeIcon } from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import { BlurRevealText } from "@/components/BlurRevealText";

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="relative z-[6] w-full bg-[#FFF569] py-24 md:py-32">
      <div className="mx-auto max-w-[1200px] px-4 md:px-8">
        {/* Sticky Centered Title Behind Scrolling Cards */}
        <div className="pointer-events-none flex flex-col items-center text-center lg:sticky lg:top-[36vh] lg:z-0 lg:mb-[-180px]">
          <div className="inline-flex items-center gap-2 text-[15px] font-medium text-[#FF4400]">
            <HeartTabIcon className="h-5 w-5" />
            <span>Testimonials</span>
          </div>
          <h2 className="font-display mt-3 text-[52px] font-semibold leading-[0.95] tracking-[-0.04em] text-[#090909] md:text-[76px] lg:text-[88px]">
            <BlurRevealText text="Members' Words" />
          </h2>
          <p className="mt-4 max-w-[520px] text-[16px] font-medium leading-[1.5] text-[#090909]/70">
            Real stories from people who showed up, put in the work, and changed their
            lives.
          </p>
        </div>

        {/* Staggered Editorial Testimonial Cards */}
        <div className="relative z-10 mt-14 flex flex-col gap-10 lg:mt-44 lg:gap-16">
          {/* Row 1: Left + Right offset */}
          <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2 lg:gap-12">
            <Reveal>
              <TestimonialCard item={TESTIMONIALS[0]} className="lg:mr-auto" />
            </Reveal>
            <Reveal delayMs={100}>
              <TestimonialCard item={TESTIMONIALS[1]} className="lg:mt-36 lg:ml-auto" />
            </Reveal>
          </div>

          {/* Row 2: Centered */}
          <div className="flex justify-center">
            <Reveal>
              <TestimonialCard item={TESTIMONIALS[2]} />
            </Reveal>
          </div>

          {/* Row 3: Left + Right offset */}
          <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2 lg:gap-12">
            <Reveal>
              <TestimonialCard item={TESTIMONIALS[3]} className="lg:mt-24 lg:mr-auto" />
            </Reveal>
            <Reveal delayMs={100}>
              <TestimonialCard item={TESTIMONIALS[4]} className="lg:ml-auto" />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({
  item,
  className = "",
}: {
  item: (typeof TESTIMONIALS)[number];
  className?: string;
}) {
  return (
    <article
      className={`group relative flex h-[402px] w-full max-w-[370px] flex-col justify-between overflow-hidden rounded-[10px] bg-[#090909] p-6 text-[#FFF569] shadow-[0_18px_40px_rgba(0,0,0,0.2)] ${className}`}
    >
      <Image
        src={item.image.src}
        alt={item.image.alt}
        width={item.image.width}
        height={item.image.height}
        sizes="370px"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-700 group-hover:scale-105"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#090909]/75 via-[#090909]/45 to-[#090909]/85" />

      <div className="relative z-10">
        <QuoteFillIcon className="h-6 w-6 text-[#FFF569]" />
        <p className="mt-5 text-[19px] font-medium leading-[1.35] tracking-[-0.01em] text-[#FFF569] md:text-[20px]">
          {item.quote}
        </p>

        <div className="mt-6 text-[15px] font-medium leading-snug text-[#FFF569]">
          <div>{item.author}</div>
          <div className="text-[#FFF569]/80">{item.city}</div>
        </div>
      </div>

      <div className="relative z-10 flex items-center gap-2 border-t border-[#FFF569]/30 pt-4 text-[14px] font-normal text-[#FFF569]">
        <VerifiedBadgeIcon className="h-[18px] w-[18px] shrink-0 text-[#FFF569]" />
        <span>{item.tag}</span>
      </div>
    </article>
  );
}
