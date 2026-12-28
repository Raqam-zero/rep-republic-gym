import Image from "next/image";
import type { MediaAsset } from "@/data/repRepublic";

interface VisualBreakImageProps {
  image: MediaAsset;
  className?: string;
}

export function VisualBreakImage({ image, className = "" }: VisualBreakImageProps) {
  return (
    <section className={`relative w-full overflow-hidden bg-[#090909] ${className}`}>
      <div className="relative h-[56vh] min-h-[420px] max-h-[820px] w-full md:h-[78vh]">
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes="100vw"
          className="h-full w-full object-cover object-center"
        />
      </div>
    </section>
  );
}

interface VisualBreakVideoProps {
  src: string;
  label: string;
}

export function VisualBreakVideo({ src, label }: VisualBreakVideoProps) {
  return (
    <section aria-label={label} className="relative w-full overflow-hidden bg-[#090909]">
      <div className="relative h-[56vh] min-h-[420px] max-h-[820px] w-full md:h-[78vh]">
        <video
          src={src}
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover object-center"
        />
      </div>
    </section>
  );
}
