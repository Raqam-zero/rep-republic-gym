import Image from "next/image";
import { COACHES, MOMENTS_GALLERY, SUBPAGE_ASSETS } from "@/data/repRepublic";
import { OrangeTicker } from "@/components/Ticker";
import { StatsMarqueeSection } from "@/components/sections/StatsMarqueeSection";
import { VisualBreakImage } from "@/components/sections/VisualBreak";
import { FaqSection } from "@/components/sections/FaqSection";
import { BlogSection } from "@/components/sections/BlogSection";
import { RollingButton } from "@/components/RollingButton";
import { Reveal } from "@/components/Reveal";
import { BlurRevealText } from "@/components/BlurRevealText";
import {
  CameraTabIcon,
  CertificateIcon,
  CoachPersonalIcon,
  PhilosophyIcon,
  SafetyIcon,
  StarDuotoneIcon,
  TeamTabIcon,
} from "@/components/icons";

export const metadata = {
  title: "About — Rep Republic",
  description: "Built on sweat and community since 2015. Meet the Rep Republic coaching team and moments.",
};

export default function AboutPage() {
  const repeatedCoaches = [...COACHES, ...COACHES];

  return (
    <div className="w-full bg-[#FFF569] text-[#090909]">
      {/* Sticky Hero Banner — stays pinned as Our Story slides over it */}
      <section className="sticky top-16 z-[1] h-[450px] w-full overflow-clip bg-[#090909]">
        <Image
          src={SUBPAGE_ASSETS.aboutHero.src}
          alt={SUBPAGE_ASSETS.aboutHero.alt}
          width={SUBPAGE_ASSETS.aboutHero.width}
          height={SUBPAGE_ASSETS.aboutHero.height}
          priority
          sizes="100vw"
          className="h-full w-full object-cover object-top"
        />
      </section>

      <OrangeTicker />

      {/* Our Story + Philosophy (slides over Hero) */}
      <section className="relative z-[6] bg-[#FFF569]">
        <div className="mx-auto max-w-[1160px] px-4 py-20 md:px-8 md:py-28">
          <Reveal variant="down" immediate>
            <div className="inline-flex items-center gap-2 text-[15px] font-medium text-[#FF4400]">
              <StarDuotoneIcon className="h-5 w-5" />
              <span>Our Story</span>
            </div>

            <h1 className="font-display mt-3 text-[56px] font-bold uppercase leading-[0.88] tracking-[-0.045em] md:text-[104px] lg:text-[138px]">
              <span className="block text-[#090909]">
                <BlurRevealText immediate text="WE ARE" />
              </span>
              <span className="block text-[#FF4400]">
                <BlurRevealText immediate baseDelayMs={120} text="REP® REPUBLIC." />
              </span>
            </h1>
          </Reveal>

          {/* Why Us */}
          <div className="mt-16 grid grid-cols-1 gap-10 border-t border-[#090909]/25 pt-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal>
                <div className="text-[15px] font-medium text-[#FF4400]">Why us?</div>
                <h2 className="font-display mt-2 text-[40px] font-semibold leading-[1.0] tracking-[-0.03em] md:text-[56px]">
                  <BlurRevealText text="Built on Sweat & Community" />
                </h2>
              </Reveal>
            </div>

            <div className="space-y-5 text-[16px] font-medium leading-[1.6] text-[#090909]/80 lg:col-span-7">
              <Reveal delayMs={80}>
                <p>
                  Rep Republic was born from one belief: everyone deserves access to
                  world-class fitness coaching, premium equipment, and a community that
                  actually shows up for you. Founded in 2015, we&apos;ve grown from a single
                  training floor to a network of 5 facilities.
                </p>
                <p className="mt-4">
                  What started as a small group training space run by two passionate coaches
                  has grown into a community of over 2,400 members.
                </p>

                <div className="mt-7 flex flex-col gap-3">
                  <div className="inline-flex items-center gap-2.5 text-[15px] font-semibold text-[#090909]">
                    <CertificateIcon className="h-5 w-5 text-[#FF4400]" />
                    <span>Certified Coaches</span>
                  </div>
                  <div className="inline-flex items-center gap-2.5 text-[15px] font-semibold text-[#090909]">
                    <SafetyIcon className="h-5 w-5 text-[#FF4400]" />
                    <span>Safety First</span>
                  </div>
                  <div className="inline-flex items-center gap-2.5 text-[15px] font-semibold text-[#090909]">
                    <CoachPersonalIcon className="h-5 w-5 text-[#FF4400]" />
                    <span>Personalized Coaching</span>
                  </div>
                </div>

                <div className="mt-8">
                  <RollingButton href="/#programs" variant="primary" className="h-11 px-7">
                    View Courses
                  </RollingButton>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Our Philosophy */}
          <div className="mt-20 border-t border-[#090909]/25 pt-14">
            <Reveal>
              <div className="inline-flex items-center gap-2 text-[15px] font-medium text-[#FF4400]">
                <PhilosophyIcon className="h-5 w-5" />
                <span>Our Philosophy</span>
              </div>

              <blockquote className="font-display mt-6 max-w-[980px] text-[28px] font-semibold leading-[1.18] tracking-[-0.03em] text-[#090909] md:text-[42px] lg:text-[48px]">
                <span className="inline-block w-12 md:w-28" aria-hidden="true" />
                At Rep Republic, we&apos;re more than just a gym. We&apos;re a community built
                on grit, discipline, and the belief that every single person is capable of
                transformation.
              </blockquote>

              <p className="mt-6 max-w-[760px] text-[18px] font-medium leading-[1.55] text-[#090909]/75 md:text-[22px]">
                For years, we&apos;ve been coaching Americans of all fitness levels, from total
                beginners stepping into a gym for the first time to seasoned athletes chasing
                personal records®.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <StatsMarqueeSection />
      <OrangeTicker />

      {/* Meet the Coaches — White Full-Width Marquee Section */}
      <section className="rr-marquee-wrap relative z-[6] w-full overflow-hidden bg-white py-20 text-[#090909] md:py-28">
        <div className="mx-auto max-w-[1160px] px-4 text-center md:px-8">
          <Reveal>
            <div className="inline-flex items-center gap-2 text-[15px] font-medium text-[#FF4400]">
              <TeamTabIcon className="h-5 w-5" />
              <span>The Team</span>
            </div>
            <h2 className="font-display mt-3 text-[52px] font-semibold leading-[0.95] tracking-[-0.04em] text-[#090909] md:text-[76px] lg:text-[88px]">
              <BlurRevealText text="Meet the Coaches" />
            </h2>
            <p className="mt-4 text-[16px] font-medium text-[#5E5E5E]">
              Certified, experienced, and ready to guide you from day one.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 w-full overflow-hidden">
          <div className="rr-marquee-track-slow flex items-start gap-5 px-4">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex shrink-0 items-start gap-5" aria-hidden={dup === 1}>
                {repeatedCoaches.map((coach, idx) => (
                  <article key={`${dup}-${coach.name}-${idx}`} className="group w-[300px] shrink-0 md:w-[340px]">
                    <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[8px] bg-[#090909]">
                      <Image
                        src={coach.image.src}
                        alt={coach.image.alt}
                        width={coach.image.width}
                        height={coach.image.height}
                        loading="eager"
                        sizes="340px"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="mt-3.5 text-left">
                      <h3 className="text-[19px] font-medium leading-tight text-[#090909]">
                        {coach.name}
                      </h3>
                      <div className="mt-1 text-[15px] font-medium text-[#5E5E5E]">
                        {coach.specialty}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sticky Full-Screen Break Image before Gallery */}
      <VisualBreakImage image={SUBPAGE_ASSETS.aboutMidBreak} />

      {/* Gallery — Meet the Moments (slides over Break Image; Sticky Heading + Tilted Collage) */}
      <section id="gallery" className="relative z-[8] w-full bg-[#FFF569] py-24 md:py-32">
        <div className="mx-auto max-w-[1280px] px-4 md:px-8">
          <div className="pointer-events-none flex flex-col items-center text-center lg:sticky lg:top-[36vh] lg:z-0 lg:mb-[-140px]">
            <div className="inline-flex items-center gap-2 text-[15px] font-medium text-[#FF4400]">
              <CameraTabIcon className="h-5 w-5" />
              <span>Gallery</span>
            </div>
            <h2 className="font-display mt-3 text-[52px] font-semibold leading-[0.95] tracking-[-0.04em] text-[#090909] md:text-[76px] lg:text-[88px]">
              <BlurRevealText text="Meet the Moments" />
            </h2>
            <p className="mt-4 text-[16px] font-medium text-[#090909]/70">
              Snapshots of real sweat, real results, and real community.
            </p>
          </div>

          <div className="relative z-10 mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:mt-36 lg:grid-cols-3 lg:gap-12">
            {MOMENTS_GALLERY.map((photo, idx) => (
              <Reveal key={photo.src} variant="scale" delayMs={(idx % 3) * 80}>
                <div
                  style={{ transform: `rotate(${photo.rotate})` }}
                  className={`mx-auto w-full max-w-[300px] overflow-hidden rounded-[6px] bg-[#090909] shadow-[0_18px_36px_rgba(0,0,0,0.2)] transition-transform duration-500 hover:rotate-0 hover:scale-[1.03] ${
                    idx % 3 === 1 ? "lg:mt-14" : ""
                  }`}
                >
                  <div className="relative aspect-[3/4] w-full">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      sizes="(max-width: 640px) 100vw, 300px"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FaqSection />
      <OrangeTicker />
      <BlogSection />

      {/* Sticky Full-Screen Break Image before Footer */}
      <VisualBreakImage image={SUBPAGE_ASSETS.aboutBottomBreak} />
    </div>
  );
}
