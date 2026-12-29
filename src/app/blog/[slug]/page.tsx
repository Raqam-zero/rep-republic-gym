import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ALL_BLOGS, HOME_BLOGS, SUBPAGE_ASSETS } from "@/data/repRepublic";
import { Reveal } from "@/components/Reveal";
import { BlurRevealText } from "@/components/BlurRevealText";
import { RollingButton } from "@/components/RollingButton";

export function generateStaticParams() {
  return ALL_BLOGS.map((post) => ({ slug: post.slug }));
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = ALL_BLOGS.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = HOME_BLOGS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <article className="w-full bg-white text-[#090909]">
      {/* Sticky Full-Viewport Cinematic Hero — white article body slides up OVER it */}
      <section className="sticky top-16 z-[1] flex min-h-[calc(100vh-64px)] w-full flex-col justify-between overflow-clip bg-[#090909] px-4 py-10 text-[#FFF569] md:px-10">
        <div className="pointer-events-none absolute inset-0">
          <Image
            src={post.image.src}
            alt={post.image.alt}
            width={post.image.width}
            height={post.image.height}
            priority
            sizes="100vw"
            className="h-full w-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#090909]/60 via-[#090909]/35 to-[#090909]/80" />
        </div>

        {/* Decorative crosshairs matching reference */}
        <span aria-hidden="true" className="pointer-events-none absolute top-[45%] left-[10%] hidden text-xl text-[#FFF569]/60 md:block">+</span>
        <span aria-hidden="true" className="pointer-events-none absolute top-[55%] left-[10%] hidden text-xl text-[#FFF569]/60 md:block">+</span>
        <span aria-hidden="true" className="pointer-events-none absolute top-[45%] right-[10%] hidden text-xl text-[#FFF569]/60 md:block">+</span>
        <span aria-hidden="true" className="pointer-events-none absolute top-[55%] right-[10%] hidden text-xl text-[#FFF569]/60 md:block">+</span>

        <div className="relative z-10">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-[14px] font-medium text-[#FFF569]/85 transition-colors hover:text-[#FFF569]"
          >
            ← All Articles
          </Link>
        </div>

        <div className="relative z-10 mx-auto flex max-w-[960px] flex-col items-center py-12 text-center">
          <span className="rounded-full bg-[#FFF569] px-4 py-1 text-[14px] font-medium text-[#FF4400]">
            {post.category}
          </span>
          <h1 className="font-display mt-5 text-[52px] font-bold uppercase leading-[0.88] tracking-[-0.04em] text-[#FFF569] md:text-[104px] lg:text-[132px]">
            <BlurRevealText immediate text={post.title} />
          </h1>
        </div>

        <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-wrap items-center justify-between gap-4 text-[14px] font-medium text-white/90 md:text-[15px]">
          <div>
            <span className="text-white/65">Date: </span>
            <span>Mar 18, 2025</span>
          </div>
          <div>
            <span className="text-white/65">Author: </span>
            <span>Aria Mendes</span>
          </div>
        </div>
      </section>

      {/* Numbered Editorial Article Body (White Curtain sliding over Sticky Hero) */}
      <section className="relative z-[6] w-full bg-white">
        <div className="mx-auto max-w-[960px] px-4 py-16 md:px-8 md:py-24">
          <Reveal>
            <div className="grid grid-cols-1 gap-6 border-b border-[#090909]/20 pb-14 md:grid-cols-12">
              <div className="text-[15px] font-medium text-[#FF4400] md:col-span-2">001</div>
              <div className="md:col-span-10">
                <h2 className="font-display text-[34px] font-semibold leading-[1.05] tracking-[-0.03em] md:text-[48px]">
                  The Starting Point
                </h2>
                <p className="mt-5 text-[16px] font-medium leading-[1.68] text-[#090909]/80 md:text-[17px]">
                  {post.excerpt}
                </p>
                {post.body[0] && (
                  <p className="mt-4 text-[16px] font-medium leading-[1.68] text-[#090909]/80 md:text-[17px]">
                    {post.body[0]}
                  </p>
                )}
              </div>
            </div>
          </Reveal>

          {/* Full-Width Mid-Article Photo */}
          <Reveal variant="scale">
            <div className="relative my-14 aspect-[16/10] w-full overflow-hidden rounded-[12px] bg-[#090909]">
              <Image
                src={SUBPAGE_ASSETS.blogArticleBreak.src}
                alt={SUBPAGE_ASSETS.blogArticleBreak.alt}
                width={SUBPAGE_ASSETS.blogArticleBreak.width}
                height={SUBPAGE_ASSETS.blogArticleBreak.height}
                sizes="(max-width: 960px) 100vw, 960px"
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>

          <Reveal>
            <div className="grid grid-cols-1 gap-6 border-b border-[#090909]/20 pb-14 md:grid-cols-12">
              <div className="text-[15px] font-medium text-[#FF4400] md:col-span-2">002</div>
              <div className="md:col-span-10">
                <h2 className="font-display text-[34px] font-semibold leading-[1.05] tracking-[-0.03em] md:text-[48px]">
                  Strength Is Built Slowly
                </h2>
                {post.body.slice(1).map((paragraph, i) => (
                  <p
                    key={i}
                    className="mt-5 text-[16px] font-medium leading-[1.68] text-[#090909]/80 md:text-[17px]"
                  >
                    {paragraph}
                  </p>
                ))}
                {post.body.length < 2 && (
                  <p className="mt-5 text-[16px] font-medium leading-[1.68] text-[#090909]/80 md:text-[17px]">
                    Our coaches track every session. Every lift, every set, every rep. When
                    progress stalls, we adjust. When form drifts, we correct. That&apos;s the
                    difference between training with a plan and just showing up.
                  </p>
                )}
              </div>
            </div>
          </Reveal>

          {/* Related Articles */}
          <div className="mt-16">
            <div className="flex items-center justify-between gap-4">
              <h3 className="font-display text-[30px] font-semibold tracking-[-0.03em]">
                More from the Journal
              </h3>
              <RollingButton href="/blog" variant="dark" className="h-10 px-5 text-[14px]">
                View All
              </RollingButton>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {related.map((item) => (
                <Link key={item.slug} href={`/blog/${item.slug}`} className="group block">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[8px] bg-[#090909]">
                    <Image
                      src={item.image.src}
                      alt={item.image.alt}
                      width={item.image.width}
                      height={item.image.height}
                      sizes="(max-width: 640px) 100vw, 300px"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-3 flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2">
                      <span className="text-[13px] text-[#090909]/60">{item.number}</span>
                      <div>
                        <div className="text-[16px] font-medium leading-snug group-hover:text-[#FF4400]">
                          {item.title}
                        </div>
                        <div className="text-[13px] text-[#090909]/65">{item.category}</div>
                      </div>
                    </div>
                    <span className="text-[13px] text-[#090909]/60">{item.year}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
