import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ALL_BLOGS } from "@/data/repRepublic";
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

  return (
    <article className="w-full bg-[#FFF569] py-16 text-[#090909] md:py-24">
      <div className="mx-auto max-w-[820px] px-4 md:px-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-[14px] font-medium text-[#FF4400] hover:underline"
        >
          ← Back to Journal
        </Link>

        <div className="mt-6 flex items-center gap-3 text-[14px] font-medium text-[#090909]/65">
          <span>{post.number}</span>
          <span>•</span>
          <span>{post.category}</span>
          <span>•</span>
          <span>{post.year}</span>
        </div>

        <h1 className="font-display mt-3 text-[44px] font-semibold leading-[0.98] tracking-[-0.04em] text-[#090909] md:text-[72px]">
          {post.title}
        </h1>

        <p className="mt-5 text-[18px] font-medium leading-[1.5] text-[#090909]/75 md:text-[20px]">
          {post.excerpt}
        </p>

        <div className="relative mt-10 aspect-[16/10] w-full overflow-hidden rounded-[12px] bg-[#090909]">
          <Image
            src={post.image.src}
            alt={post.image.alt}
            width={post.image.width}
            height={post.image.height}
            priority
            sizes="(max-width: 820px) 100vw, 820px"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="mt-10 space-y-6 text-[17px] font-medium leading-[1.7] text-[#090909]/85">
          {post.body.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-[#090909]/25 pt-8">
          <div>
            <div className="font-display text-[24px] font-semibold">
              Ready to train with Rep Republic?
            </div>
            <div className="text-[15px] text-[#090909]/70">
              Start your free 3-day trial — no card needed.
            </div>
          </div>
          <RollingButton href="/contact" variant="primary" className="h-11 px-7">
            Get Started
          </RollingButton>
        </div>
      </div>
    </article>
  );
}
