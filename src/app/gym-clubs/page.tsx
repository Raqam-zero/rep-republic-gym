import Image from "next/image";
import { ASSETS, GYM_CLUBS, type GymClub } from "@/data/repRepublic";
import { OrangeTicker } from "@/components/Ticker";
import { FaqSection } from "@/components/sections/FaqSection";
import { RollingButton } from "@/components/RollingButton";
import {
  ClubCardioIcon,
  ClubFlagIcon,
  ClubPowerliftingIcon,
  ClubWellnessIcon,
  LocationTabIcon,
} from "@/components/icons";

export const metadata = {
  title: "Our Gym Clubs — Rep Republic",
  description: "Four top-tier Rep Republic training facilities across the city.",
};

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

export default function GymClubsPage() {
  return (
    <div className="w-full bg-[#FFF569] text-[#090909]">
      {/* Split Hero Photography */}
      <section className="grid grid-cols-1 md:grid-cols-2">
        <div className="relative h-[46vh] min-h-[340px] max-h-[580px] overflow-hidden bg-[#090909]">
          <Image
            src={ASSETS.marquee2.src}
            alt={ASSETS.marquee2.alt}
            width={ASSETS.marquee2.width}
            height={ASSETS.marquee2.height}
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="relative h-[46vh] min-h-[340px] max-h-[580px] overflow-hidden bg-[#090909]">
          <Image
            src={GYM_CLUBS[0].image.src}
            alt={GYM_CLUBS[0].image.alt}
            width={GYM_CLUBS[0].image.width}
            height={GYM_CLUBS[0].image.height}
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="h-full w-full object-cover"
          />
        </div>
      </section>

      <section className="mx-auto max-w-[1160px] px-4 py-20 md:px-8 md:py-24">
        <div className="inline-flex items-center gap-2 text-[15px] font-medium text-[#FF4400]">
          <LocationTabIcon className="h-5 w-5" />
          <span>Gym Locations</span>
        </div>

        <h1 className="font-display mt-3 text-[52px] font-semibold leading-[0.95] tracking-[-0.04em] text-[#090909] md:text-[84px]">
          Your City.
          <br />
          Your Gym.
        </h1>

        <p className="mt-4 text-[18px] font-medium text-[#090909]/70">
          Four facilities across the city. Find the one that fits.
        </p>

        <div className="mt-14 flex flex-col gap-8">
          {GYM_CLUBS.map((club) => (
            <article
              key={club.slug}
              className="grid grid-cols-1 items-center gap-8 rounded-[12px] border border-[#090909]/25 bg-white p-4 md:p-6 lg:grid-cols-12"
            >
              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[8px] bg-[#090909] lg:col-span-6">
                <Image
                  src={club.image.src}
                  alt={club.image.alt}
                  width={club.image.width}
                  height={club.image.height}
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="h-full w-full object-cover"
                />
                <span className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#FFF569] px-3.5 py-1.5 text-[14px] font-medium text-[#FF4400]">
                  <ClubBadgeIcon icon={club.badgeIcon} />
                  <span>{club.badge}</span>
                </span>
              </div>

              <div className="flex flex-col justify-between lg:col-span-6">
                <div>
                  <h2 className="font-display text-[34px] font-semibold leading-tight tracking-[-0.03em] text-[#090909] md:text-[42px]">
                    {club.name}
                  </h2>
                  <p className="mt-3 text-[15px] font-medium leading-[1.55] text-[#5E5E5E] md:text-[16px]">
                    {club.longDescription}
                  </p>

                  <div className="mt-6 space-y-1.5 border-t border-[#090909]/15 pt-5 text-[14px] font-medium text-[#090909]">
                    <div>{club.address}</div>
                    <div className="text-[#5E5E5E]">{club.hours}</div>
                    <div className="text-[#FF4400]">{club.spotsLeft}</div>
                  </div>
                </div>

                <div className="mt-6">
                  <RollingButton href="/contact" variant="primary" className="h-11 px-7">
                    {club.ctaLabel}
                  </RollingButton>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <OrangeTicker />
      <FaqSection />
    </div>
  );
}
