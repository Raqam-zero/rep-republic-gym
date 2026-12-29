import Image from "next/image";
import Link from "next/link";
import { GYM_CLUBS, type GymClub } from "@/data/repRepublic";
import {
  ClubCardioIcon,
  ClubFlagIcon,
  ClubPowerliftingIcon,
  ClubWellnessIcon,
  LocationTabIcon,
} from "@/components/icons";
import { CeoCard } from "@/components/CeoCard";
import { BlurRevealText } from "@/components/BlurRevealText";

function ClubBadgeIcon({ icon }: { icon: GymClub["badgeIcon"] }) {
  switch (icon) {
    case "flagship":
      return <ClubFlagIcon className="h-4 w-4 text-[#FF4400]" />;
    case "powerlifting":
      return <ClubPowerliftingIcon className="h-4 w-4 text-[#FF4400]" />;
    case "wellness":
      return <ClubWellnessIcon className="h-4 w-4 text-[#FF4400]" />;
    case "cardio":
      return <ClubCardioIcon className="h-4 w-4 text-[#FF4400]" />;
  }
}

export function GymClubsSection() {
  return (
    <section id="locations" className="relative z-[6] w-full bg-[#FF4400] py-20 text-[#FFF569] md:py-28">
      <div className="mx-auto grid max-w-[1160px] grid-cols-1 gap-12 px-4 md:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Sticky Column */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <div className="inline-flex items-center gap-2 text-[15px] font-medium text-[#FFF569]">
              <LocationTabIcon className="h-5 w-5" />
              <span>Gym Locations</span>
            </div>

            <h2 className="font-display mt-3 text-[52px] font-semibold leading-[0.95] tracking-[-0.04em] text-[#FFF569] md:text-[72px] lg:text-[84px]">
              <BlurRevealText text="Our Gym Clubs" />
            </h2>

            <p className="mt-5 max-w-[360px] text-[16px] font-medium leading-[1.5] text-[#FFF569]/90">
              We run sessions across our top-tier facilities
            </p>

            <div className="mt-8">
              <CeoCard label="Talk to CEO" variant="yellow" />
            </div>
          </div>
        </div>

        {/* Right Sticky-Stacking Yellow-Framed Club Cards */}
        <div className="flex flex-col gap-8 lg:col-span-7">
          {GYM_CLUBS.map((club, idx) => {
            const stickyTop = 92 + idx * 24;
            return (
              <article
                key={club.slug}
                style={{ top: `${stickyTop}px` }}
                className="group sticky overflow-hidden rounded-[10px] bg-[#FFF569] p-3.5 text-[#090909] shadow-[0_14px_36px_rgba(0,0,0,0.22)] md:p-4"
              >
                <Link href="/gym-clubs" className="block">
                  <div className="relative aspect-[550/360] w-full overflow-hidden rounded-[8px] bg-[#090909]">
                    <Image
                      src={club.image.src}
                      alt={club.image.alt}
                      width={club.image.width}
                      height={club.image.height}
                      sizes="(max-width: 1024px) 100vw, 620px"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    {/* Top-Right Yellow Pill Badge */}
                    <span className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#FFF569] px-3.5 py-1.5 text-[14px] font-medium text-[#FF4400] shadow-sm">
                      <ClubBadgeIcon icon={club.badgeIcon} />
                      <span>{club.badge}</span>
                    </span>
                  </div>

                  <div className="px-1.5 pt-4 pb-2">
                    <h3 className="font-display text-[26px] font-semibold leading-tight tracking-[-0.02em] text-[#090909] md:text-[28px]">
                      {club.name}
                    </h3>
                    <p className="mt-2 text-[15px] font-medium leading-[1.5] text-[#090909]/70 md:text-[16px]">
                      {club.description}
                    </p>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
