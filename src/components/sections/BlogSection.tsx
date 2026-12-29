import Image from "next/image";
import Link from "next/link";
import { HOME_BLOGS, type BlogPost } from "@/data/repRepublic";
import { BlogTabIcon } from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import { BlurRevealText } from "@/components/BlurRevealText";

const DESKTOP_HEIGHT_CLASSES = [
  "lg:h-[238px]",
  "lg:h-[298px]",
  "lg:h-[382px]",
  "lg:h-[462px]",
];

export function BlogSection({ posts = HOME_BLOGS }: { posts?: BlogPost[] }) {
  return (
    <section id="blogs" className="relative z-[8] w-full bg-[#FFF569] py-20 md:py-28">
      <div className="mx-auto max-w-[1200px] px-4 md:px-8">
        {/* Centered Header */}
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 text-[15px] font-medium text-[#FF4400]">
              <BlogTabIcon className="h-5 w-5" />
              <span>Our Blogs</span>
            </div>

            <h2 className="font-display mt-3 text-[52px] font-semibold leading-[0.95] tracking-[-0.04em] text-[#090909] md:text-[76px] lg:text-[88px]">
              <BlurRevealText text="Read. Train. Repeat." />
            </h2>
          </div>
        </Reveal>

        {/* 4-Column Staggered-Height Blog Grid */}
        <div className="mt-14 grid grid-cols-1 items-start gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {posts.map((post, idx) => (
            <Reveal key={post.slug} variant="scale" delayMs={idx * 70}>
              <Link href={`/blog/${post.slug}`} className="group block">
                <div
                  className={`relative h-[260px] w-full overflow-hidden rounded-[8px] bg-[#090909] ${
                    DESKTOP_HEIGHT_CLASSES[idx] ?? "lg:h-[320px]"
                  }`}
                >
                  <Image
                    src={post.image.src}
                    alt={post.image.alt}
                    width={post.image.width}
                    height={post.image.height}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 285px"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="mt-3.5 flex items-start justify-between gap-2 text-[#090909]">
                  <div className="flex items-start gap-2.5">
                    <span className="pt-0.5 text-[13px] font-normal text-[#090909]/60 tabular-nums">
                      {post.number}
                    </span>
                    <div>
                      <h3 className="text-[18px] font-medium leading-[1.25] tracking-[-0.01em] text-[#090909] transition-colors group-hover:text-[#FF4400]">
                        {post.title}
                      </h3>
                      <div className="mt-1 text-[14px] font-medium text-[#090909]/65">
                        {post.category}
                      </div>
                    </div>
                  </div>
                  <span className="shrink-0 pt-0.5 text-[13px] font-normal text-[#090909]/60">
                    {post.year}
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
