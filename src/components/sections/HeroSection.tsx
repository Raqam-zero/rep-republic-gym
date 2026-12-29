import Image from "next/image";
import { ASSETS } from "@/data/repRepublic";
import { ArrowDownIcon, StarFillIcon } from "@/components/icons";
import { CeoCard } from "@/components/CeoCard";
import { RollingButton } from "@/components/RollingButton";
import { Reveal } from "@/components/Reveal";
import { BlurRevealText } from "@/components/BlurRevealText";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[calc(100vh-64px)] min-h-[760px] w-full flex-col justify-between overflow-hidden bg-[#090909] text-[#FFF569]"
    >
      {/* Full-bleed Hero Background Image */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src={ASSETS.heroBg.src}
          alt={ASSETS.heroBg.alt}
          width={ASSETS.heroBg.width}
          height={ASSETS.heroBg.height}
          priority
          sizes="100vw"
          className="h-full w-full object-cover object-center"
        />
        {/* Subtle dark vignette for crisp text legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#090909]/40 via-transparent to-[#090909]/70" />
      </div>

      {/* Subtle decorative crosshair markers matching reference */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-[46%] left-[24%] hidden text-[20px] font-light text-[#FFF569]/45 lg:block"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-[48%] right-[27%] hidden text-[20px] font-light text-[#FFF569]/45 lg:block"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[22%] left-[49.5%] hidden text-[20px] font-light text-[#FFF569]/45 lg:block"
      >
        +
      </span>

      {/* Top Display Wordmark & Meta Row */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 pt-5 md:px-7 lg:px-8">
        <Reveal variant="down" immediate delayMs={60}>
          <h1 className="font-display w-full select-none font-bold uppercase tracking-[-0.045em] text-[#FFF569]">
            {/* Desktop single-line wordmark */}
            <span className="hidden items-baseline justify-center whitespace-nowrap text-[clamp(76px,13.2vw,190px)] leading-[0.86] lg:flex">
              <span>REP</span>
              <span className="mx-[0.01em] inline-flex -translate-y-[0.34em] items-center justify-center text-[0.58em] font-semibold leading-none text-[#FF4400]">
                ®
              </span>
              <span>REPUBLIC</span>
            </span>

            {/* Tablet / Mobile two-line stacked wordmark */}
            <span className="flex flex-col lg:hidden">
              <span className="flex items-start justify-between text-[clamp(108px,32vw,200px)] leading-[0.8]">
                <span>REP</span>
                <span className="text-[0.65em] font-semibold leading-none text-[#FF4400]">®</span>
              </span>
              <span className="mt-1 block text-[clamp(66px,19vw,152px)] leading-[0.84]">
                REPUBLIC
              </span>
            </span>
          </h1>
        </Reveal>

        {/* Rating + Cities Sub-row */}
        <Reveal variant="up" immediate delayMs={220}>
          <div className="mt-4 flex flex-wrap items-start justify-between gap-4 text-[14px] font-medium leading-snug text-[#FFF569] md:text-[15px]">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-1.5">
                <div className="flex items-center gap-0.5 text-[#FFF569]">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <StarFillIcon key={s} className="h-[15px] w-[15px]" />
                  ))}
                </div>
                <span className="ml-1 font-medium">5 / 5</span>
              </div>
              <span className="text-[#FFF569]/90">Best Rated Gym Club</span>
            </div>

            <div className="flex flex-col items-end gap-1 text-right">
              <span>35 Certified Coaches</span>
              <span className="text-[#FFF569]/90">New York, NY | Miami, FL</span>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Middle-Right Floating Talk to CEO Card (Desktop) */}
      <div className="relative z-10 mx-auto hidden w-full max-w-[1440px] justify-end px-8 lg:flex">
        <Reveal variant="scale" immediate delayMs={360}>
          <CeoCard label="Talk to CEO" variant="white" />
        </Reveal>
      </div>

      {/* Bottom Lead Copy, CTAs & Scroll Cue */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 pt-16 pb-7 md:px-7 lg:px-8 lg:pt-6">
        <div className="flex flex-col items-center text-center lg:max-w-[460px] lg:items-start lg:text-left">
          <p className="font-display text-[20px] font-semibold leading-[1.22] tracking-[-0.02em] text-[#FFF569] md:text-[26px]">
            <BlurRevealText
              immediate
              baseDelayMs={260}
              wordDelayMs={32}
              text="Built for people who want more than a gym membership. Expert coaching and a plan that works."
            />
          </p>

          <Reveal variant="up" immediate delayMs={480} className="w-full lg:w-auto">
            <div className="mt-6 flex w-full flex-col gap-3 sm:flex-row lg:w-auto">
              <RollingButton
                href="/contact"
                variant="primary"
                className="h-12 w-full px-8 lg:w-auto"
              >
                Get Started
              </RollingButton>
              <RollingButton
                href="/blog"
                variant="secondary"
                className="h-12 w-full px-8 lg:w-auto"
              >
                Explore Blog
              </RollingButton>
            </div>
          </Reveal>

          <a
            href="#experience"
            aria-label="Scroll down to Experience Rep Republic"
            className="rr-arrow-bounce mt-7 inline-flex items-center justify-center text-[#FFF569] transition-opacity hover:opacity-80"
          >
            <ArrowDownIcon className="h-[30px] w-[31px]" />
          </a>
        </div>
      </div>
    </section>
  );
}
