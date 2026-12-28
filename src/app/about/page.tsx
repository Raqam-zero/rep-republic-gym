import Image from "next/image";
import { ASSETS, COACHES } from "@/data/repRepublic";
import { OrangeTicker } from "@/components/Ticker";
import { StatsMarqueeSection } from "@/components/sections/StatsMarqueeSection";
import { RollingButton } from "@/components/RollingButton";
import { StarDuotoneIcon, VerifiedBadgeIcon } from "@/components/icons";

export const metadata = {
  title: "About — Rep Republic",
  description: "Built on sweat and community since 2015. Meet the Rep Republic coaching team.",
};

export default function AboutPage() {
  return (
    <div className="w-full bg-[#FFF569] text-[#090909]">
      {/* Hero Banner */}
      <section className="relative h-[52vh] min-h-[380px] max-h-[640px] w-full overflow-hidden bg-[#090909]">
        <Image
          src={ASSETS.marquee1.src}
          alt={ASSETS.marquee1.alt}
          width={ASSETS.marquee1.width}
          height={ASSETS.marquee1.height}
          priority
          sizes="100vw"
          className="h-full w-full object-cover object-top"
        />
      </section>

      <OrangeTicker />

      {/* Our Story */}
      <section className="mx-auto max-w-[1160px] px-4 py-20 md:px-8 md:py-28">
        <div className="inline-flex items-center gap-2 text-[15px] font-medium text-[#FF4400]">
          <StarDuotoneIcon className="h-5 w-5" />
          <span>Our Story</span>
        </div>

        <h1 className="font-display mt-3 text-[56px] font-bold uppercase leading-[0.9] tracking-[-0.045em] md:text-[96px] lg:text-[124px]">
          <span className="block text-[#090909]">WE ARE</span>
          <span className="block text-[#FF4400]">REP® REPUBLIC.</span>
        </h1>

        <div className="mt-14 grid grid-cols-1 gap-10 border-t border-[#090909]/25 pt-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="text-[15px] font-medium text-[#FF4400]">Why us?</div>
            <h2 className="font-display mt-2 text-[38px] font-semibold leading-[1.02] tracking-[-0.03em] md:text-[52px]">
              Built on Sweat &amp; Community
            </h2>
          </div>

          <div className="space-y-5 text-[16px] font-medium leading-[1.6] text-[#090909]/80 lg:col-span-7">
            <p>
              Rep Republic was born from one belief: everyone deserves access to
              world-class fitness coaching, premium equipment, and a community that
              actually shows up for you. Founded in 2015, we&apos;ve grown from a single
              training floor to a network of 5 facilities.
            </p>
            <p>
              What started as a small group training space run by two passionate coaches
              has grown into a community of over 2,400 members.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              {["Certified Coaches", "Safety First", "Personalized Coaching"].map((pill) => (
                <span
                  key={pill}
                  className="inline-flex items-center gap-2 rounded-full border border-[#090909]/30 bg-white px-4 py-2 text-[14px] font-medium text-[#090909]"
                >
                  <VerifiedBadgeIcon className="h-4 w-4 text-[#FF4400]" />
                  <span>{pill}</span>
                </span>
              ))}
            </div>

            <div className="pt-4">
              <RollingButton href="/#programs" variant="primary" className="h-11 px-7">
                View Courses
              </RollingButton>
            </div>
          </div>
        </div>
      </section>

      <StatsMarqueeSection />

      {/* Coaches */}
      <section id="gallery" className="mx-auto max-w-[1160px] px-4 py-20 md:px-8 md:py-28">
        <div className="text-[15px] font-medium text-[#FF4400]">The Team</div>
        <h2 className="font-display mt-2 text-[48px] font-semibold leading-[0.98] tracking-[-0.04em] md:text-[72px]">
          Meet the Coaches
        </h2>
        <p className="mt-3 max-w-[480px] text-[16px] font-medium text-[#090909]/70">
          Certified, experienced, and ready to guide you from day one.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {COACHES.map((coach) => (
            <article
              key={coach.name}
              className="group overflow-hidden rounded-[10px] border border-[#090909]/25 bg-white p-3"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[8px] bg-[#090909]">
                <Image
                  src={coach.image.src}
                  alt={coach.name}
                  width={coach.image.width}
                  height={coach.image.height}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 270px"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="px-1 pt-4 pb-2">
                <h3 className="font-display text-[22px] font-semibold leading-tight text-[#090909]">
                  {coach.name}
                </h3>
                <div className="mt-1 text-[14px] font-medium text-[#FF4400]">
                  {coach.specialty}
                </div>
                <div className="mt-1 text-[13px] text-[#5E5E5E]">{coach.role}</div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
