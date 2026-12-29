import Image from "next/image";
import { ALL_BLOGS, GYM_CLUBS, SUBPAGE_ASSETS, type GymClub } from "@/data/repRepublic";
import { OrangeTicker } from "@/components/Ticker";
import { FaqSection } from "@/components/sections/FaqSection";
import { BlogSection } from "@/components/sections/BlogSection";
import { VisualBreakImage } from "@/components/sections/VisualBreak";
import { RollingButton } from "@/components/RollingButton";
import { Reveal } from "@/components/Reveal";
import { BlurRevealText } from "@/components/BlurRevealText";
import {
  ArrowDownIcon,
  ClockDuotoneIcon,
  ClubCardioIcon,
  ClubFlagIcon,
  ClubPowerliftingIcon,
  ClubWellnessIcon,
  MapPinDuotoneIcon,
  TicketSpotsIcon,
} from "@/components/icons";

export const metadata = {
  title: "Our Gym Clubs — Rep Republic",
  description: "Four top-tier Rep Republic training facilities across the city.",
};

function ClubEyebrowIcon({ icon }: { icon: GymClub["badgeIcon"] }) {
  switch (icon) {
    case "flagship":
      return <ClubFlagIcon className="h-5 w-5 text-[#FF4400]" />;
    case "powerlifting":
      return <ClubPowerliftingIcon className="h-5 w-5 text-[#FF4400]" />;
    case "wellness":
      return <ClubWellnessIcon className="h-5 w-5 text-[#FF4400]" />;
    case "cardio":
      return <ClubCardioIcon className="h-5 w-5 text-[#FF4400]" />;
  }
}

export default function GymClubsPage() {
  const featuredBlogs = ALL_BLOGS.slice(0, 4);

  return (
    <div className="w-full bg-[#FFF569] text-[#090909]">
      {/* Sticky Full-Height 50/50 Split Hero — stays pinned as Your City. Your Gym. slides over it */}
      <section className="sticky top-16 z-[1] grid min-h-[calc(100vh-64px)] grid-cols-1 overflow-clip md:grid-cols-2">
        <div className="relative h-[44vh] min-h-[300px] overflow-hidden bg-[#090909] md:h-[calc(100vh-64px)]">
          <Image
            src={SUBPAGE_ASSETS.clubsHeroLeft.src}
            alt={SUBPAGE_ASSETS.clubsHeroLeft.alt}
            width={SUBPAGE_ASSETS.clubsHeroLeft.width}
            height={SUBPAGE_ASSETS.clubsHeroLeft.height}
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="relative h-[44vh] min-h-[300px] overflow-hidden bg-[#090909] md:h-[calc(100vh-64px)]">
          <Image
            src={SUBPAGE_ASSETS.clubsHeroRight.src}
            alt={SUBPAGE_ASSETS.clubsHeroRight.alt}
            width={SUBPAGE_ASSETS.clubsHeroRight.width}
            height={SUBPAGE_ASSETS.clubsHeroRight.height}
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Scroll Down Cue */}
        <a
          href="#clubs-list"
          className="absolute bottom-6 left-1/2 z-10 inline-flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#090909]/75 px-5 py-2.5 text-[14px] font-medium text-[#FFF569] backdrop-blur-xs transition-colors hover:bg-[#FF4400]"
        >
          <span>Scroll Down</span>
          <ArrowDownIcon className="rr-arrow-bounce h-4 w-4" />
        </a>
      </section>

      {/* Main Content Sliding Over Split Hero */}
      <section id="clubs-list" className="relative z-[6] bg-[#FFF569]">
        <div className="mx-auto max-w-[1160px] px-4 py-20 md:px-8 md:py-28">
          <Reveal>
            <div className="flex flex-col items-center text-center">
              <div className="inline-flex items-center gap-2 text-[15px] font-medium text-[#FF4400]">
                <MapPinDuotoneIcon className="h-5 w-5" />
                <span>Gym Locations</span>
              </div>

              <h1 className="font-display mt-3 text-[54px] font-semibold leading-[0.94] tracking-[-0.04em] md:text-[84px]">
                <span className="block text-[#090909]">
                  <BlurRevealText text="Your City." />
                </span>
                <span className="block text-[#FF4400]">
                  <BlurRevealText baseDelayMs={120} text="Your Gym." />
                </span>
              </h1>

              <p className="mt-4 text-[16px] font-medium text-[#090909]/75">
                Four facilities across the city. Find the one that fits.
              </p>
            </div>
          </Reveal>

          {/* 4 Full-Width Editorial Club Rows with Sticky Club Photos */}
          <div className="mt-20 flex flex-col gap-20 md:gap-28">
            {GYM_CLUBS.map((club, idx) => {
              const reverse = idx % 2 === 1;
              return (
                <article
                  key={club.slug}
                  className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14"
                >
                  {/* Text Column */}
                  <div className={`py-4 lg:col-span-6 ${reverse ? "lg:order-2" : "lg:order-1"}`}>
                    <Reveal>
                      <div className="inline-flex items-center gap-2 text-[15px] font-medium text-[#FF4400]">
                        <ClubEyebrowIcon icon={club.badgeIcon} />
                        <span>{club.badge}</span>
                      </div>

                      <h2 className="font-display mt-2.5 text-[40px] font-semibold leading-[1.02] tracking-[-0.03em] text-[#090909] md:text-[52px]">
                        {club.name}
                      </h2>

                      <p className="mt-4 max-w-[500px] text-[15px] font-medium leading-[1.58] text-[#090909]/70 md:text-[16px]">
                        {club.longDescription}
                      </p>

                      <div className="mt-6 space-y-2.5 text-[15px] font-medium text-[#090909]">
                        <div className="flex items-center gap-2.5">
                          <MapPinDuotoneIcon className="h-5 w-5 shrink-0 text-[#FF4400]" />
                          <span>{club.address}</span>
                        </div>
                        <div className="flex items-center gap-2.5">
                          <ClockDuotoneIcon className="h-5 w-5 shrink-0 text-[#FF4400]" />
                          <span>{club.hours}</span>
                        </div>
                        <div className="flex items-center gap-2.5">
                          <TicketSpotsIcon className="h-5 w-5 shrink-0 text-[#FF4400]" />
                          <span>{club.spotsLeft}</span>
                        </div>
                      </div>

                      <div className="mt-8">
                        <RollingButton href="/contact" variant="primary" className="h-11 px-7">
                          {club.ctaLabel}
                        </RollingButton>
                      </div>
                    </Reveal>
                  </div>

                  {/* Sticky Image Column */}
                  <div className={`lg:sticky lg:top-28 lg:col-span-6 ${reverse ? "lg:order-1" : "lg:order-2"}`}>
                    <Reveal variant="scale" delayMs={80}>
                      <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-[12px] bg-[#090909]">
                        <Image
                          src={club.image.src}
                          alt={club.image.alt}
                          width={club.image.width}
                          height={club.image.height}
                          sizes="(max-width: 1024px) 100vw, 560px"
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                    </Reveal>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sticky Full-Screen Break Image before FAQs */}
      <VisualBreakImage image={SUBPAGE_ASSETS.clubsBreak} />
      <OrangeTicker />
      <FaqSection />
      <OrangeTicker />
      <BlogSection posts={featuredBlogs} />
    </div>
  );
}
