import Image from "next/image";
import Link from "next/link";
import { ALL_BLOGS, SUBPAGE_ASSETS } from "@/data/repRepublic";
import { BlogTabIcon } from "@/components/icons";
import { OrangeTicker } from "@/components/Ticker";
import { Reveal } from "@/components/Reveal";
import { BlurRevealText } from "@/components/BlurRevealText";

export const metadata = {
  title: "Blog — Rep Republic Journal",
  description: "Training, nutrition, recovery, and mindset essays from Rep Republic coaches.",
};

export default function BlogIndexPage() {
  return (
    <div className="w-full bg-[#FFF569] text-[#090909]">
      {/* Sticky Hero Banner — stays pinned as Journal content slides over it */}
      <section className="sticky top-16 z-[1] h-[450px] w-full overflow-clip bg-[#090909]">
        <Image
          src={SUBPAGE_ASSETS.blogHero.src}
          alt={SUBPAGE_ASSETS.blogHero.alt}
          width={SUBPAGE_ASSETS.blogHero.width}
          height={SUBPAGE_ASSETS.blogHero.height}
          priority
          sizes="100vw"
          className="h-full w-full object-cover object-center"
        />
      </section>

      <OrangeTicker />

      <section className="relative z-[8] w-full bg-[#FFF569]">
        <div className="mx-auto max-w-[1200px] px-4 py-20 md:px-8 md:py-24">
          <Reveal variant="down" immediate>
            <div className="inline-flex items-center gap-2 text-[15px] font-medium text-[#FF4400]">
              <BlogTabIcon className="h-5 w-5" />
              <span>Our Blogs</span>
            </div>

            <h1 className="font-display mt-3 text-[58px] font-bold uppercase leading-[0.88] tracking-[-0.045em] md:text-[108px] lg:text-[138px]">
              <span className="block text-[#090909]">
                <BlurRevealText immediate text="REP®" />
              </span>
              <span className="block text-[#090909]">
                <BlurRevealText immediate baseDelayMs={80} text="REPUBLIC" />
              </span>
              <span className="block text-[#FF4400]">
                <BlurRevealText immediate baseDelayMs={160} text="JOURNAL" />
              </span>
            </h1>
          </Reveal>

          <div className="mt-16 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {ALL_BLOGS.map((post, idx) => (
              <Reveal key={post.slug} variant="scale" delayMs={(idx % 3) * 70}>
                <Link href={`/blog/${post.slug}`} className="group block">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[8px] bg-[#090909]">
                    <Image
                      src={post.image.src}
                      alt={post.image.alt}
                      width={post.image.width}
                      height={post.image.height}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 370px"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>

                  <div className="mt-3.5 flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2.5">
                      <span className="pt-0.5 text-[13px] text-[#090909]/60 tabular-nums">
                        {post.number}
                      </span>
                      <div>
                        <h2 className="text-[19px] font-medium leading-[1.25] text-[#090909] transition-colors group-hover:text-[#FF4400]">
                          {post.title}
                        </h2>
                        <div className="mt-1 text-[14px] font-medium text-[#090909]/65">
                          {post.category}
                        </div>
                      </div>
                    </div>
                    <span className="shrink-0 pt-0.5 text-[13px] text-[#090909]/60">
                      {post.year}
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
