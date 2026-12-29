import Image from "next/image";
import { STATS_MARQUEE_ITEMS } from "@/data/repRepublic";

export function StatsMarqueeSection() {
  const repeated = [...STATS_MARQUEE_ITEMS, ...STATS_MARQUEE_ITEMS];

  return (
    <section
      aria-label="Rep Republic club statistics"
      className="rr-marquee-wrap relative z-[6] w-full overflow-hidden bg-[#FFF569] py-6 md:py-10"
    >
      <div className="border-y border-[#090909]/25">
        <div className="rr-marquee-track-slow flex items-stretch">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-stretch" aria-hidden={dup === 1}>
              {repeated.map((item, idx) =>
                item.type === "stat" ? (
                  <div
                    key={`${dup}-${idx}`}
                    className="flex h-[180px] w-[268px] shrink-0 flex-col items-center justify-center border-r border-[#090909]/20 bg-[#FFF569] px-6 text-center"
                  >
                    <div className="font-display text-[52px] font-semibold leading-none tracking-[-0.03em] text-[#090909]">
                      {item.value}
                    </div>
                    <div className="mt-3 text-[15px] font-medium text-[#090909]/75">
                      {item.label}
                    </div>
                  </div>
                ) : (
                  <div
                    key={`${dup}-${idx}`}
                    className="relative h-[180px] w-[268px] shrink-0 overflow-hidden border-r border-[#090909]/20 bg-[#090909]"
                  >
                    {item.image && (
                      <Image
                        src={item.image.src}
                        alt={item.image.alt}
                        width={item.image.width}
                        height={item.image.height}
                        loading="eager"
                        sizes="268px"
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>
                )
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
