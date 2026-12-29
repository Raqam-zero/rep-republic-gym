import { ASSETS } from "@/data/repRepublic";
import { DumbbellBoldIcon, TargetIcon } from "@/components/icons";
import { RollingButton } from "@/components/RollingButton";
import { Reveal } from "@/components/Reveal";

export function ExperienceSection() {
  return (
    <section id="experience" className="relative z-[6] w-full bg-[#FFF569] py-20 md:py-28">
      <div className="mx-auto grid max-w-[1160px] grid-cols-1 items-center gap-12 px-4 md:px-8 lg:grid-cols-2 lg:gap-16">
        {/* Left Copy Column */}
        <Reveal>
          <div className="flex flex-col">
            <h2 className="font-display text-[52px] font-bold leading-[0.95] tracking-[-0.04em] md:text-[72px] lg:text-[82px]">
              <span className="block text-[#FF4400]">Experience</span>
              <span className="block text-[#090909]">
                Rep
                <span className="mx-[0.02em] inline-block -translate-y-[0.34em] text-[0.55em] font-semibold text-[#FF4400]">
                  ®
                </span>{" "}
                Republic
              </span>
            </h2>

            <div className="mt-10 border-t border-[#090909]/25 pt-8">
              <div className="flex items-center gap-3">
                <DumbbellBoldIcon className="h-9 w-9 shrink-0 text-[#FF4400]" />
                <h3 className="font-display text-[24px] font-semibold tracking-[-0.02em] text-[#090909] md:text-[26px]">
                  Who We Are
                </h3>
              </div>
              <p className="mt-3 text-[15px] font-medium leading-[1.55] text-[#090909]/75 md:text-[16px]">
                We&apos;re a high-performance fitness club focused on building strength,
                endurance, and a strong community. Our goal is to create impactful training
                experiences for individuals at every stage.
              </p>
            </div>

            <div className="mt-8 border-t border-[#090909]/25 pt-8">
              <div className="flex items-center gap-3">
                <TargetIcon className="h-9 w-9 shrink-0 text-[#FF4400]" />
                <h3 className="font-display text-[24px] font-semibold tracking-[-0.02em] text-[#090909] md:text-[26px]">
                  What Drives Us
                </h3>
              </div>
              <p className="mt-3 text-[15px] font-medium leading-[1.55] text-[#090909]/75 md:text-[16px]">
                We aim to support every member, from beginners to advanced athletes, in
                pushing their boundaries and achieving more than they thought possible.
              </p>
            </div>

            <div className="mt-8 border-t border-[#090909]/25 pt-8">
              <RollingButton href="/about" variant="primary" className="h-11 px-7">
                Learn More
              </RollingButton>
            </div>
          </div>
        </Reveal>

        {/* Right Looping Portrait Video */}
        <Reveal delayMs={120}>
          <div className="relative aspect-[548/620] w-full overflow-hidden rounded-[12px] bg-[#090909]">
            <video
              src={ASSETS.videos.experience}
              autoPlay
              loop
              muted
              playsInline
              className="h-full w-full object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
