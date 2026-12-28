import Image from "next/image";
import Link from "next/link";
import { ASSETS } from "@/data/repRepublic";
import { BrandMarkSmallIcon } from "@/components/icons";

interface CeoCardProps {
  label?: "Talk to CEO" | "Ask CEO";
  variant?: "white" | "dark" | "yellow";
  className?: string;
}

export function CeoCard({
  label = "Talk to CEO",
  variant = "white",
  className = "",
}: CeoCardProps) {
  const containerStyles =
    variant === "white"
      ? "bg-white text-[#090909] shadow-[0_12px_32px_rgba(0,0,0,0.22)]"
      : variant === "dark"
        ? "bg-[#090909] text-white"
        : "bg-[#FFF569] text-[#090909]";

  const subTextStyles =
    variant === "dark" ? "text-white/75" : "text-[#090909]/75";

  const iconColor = variant === "dark" ? "text-white" : "text-[#090909]";

  return (
    <Link
      href="/contact"
      className={`group inline-flex items-center gap-3.5 rounded-[8px] p-2 pr-3.5 transition-transform duration-300 hover:-translate-y-0.5 ${containerStyles} ${className}`}
    >
      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-[6px]">
        <Image
          src={ASSETS.ceoAvatar.src}
          alt={ASSETS.ceoAvatar.alt}
          width={ASSETS.ceoAvatar.width}
          height={ASSETS.ceoAvatar.height}
          loading="eager"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="flex min-w-[132px] flex-col justify-between py-0.5">
        <div className="flex items-center justify-between gap-4">
          <span className="text-[15px] font-medium leading-tight tracking-[-0.01em]">
            {label}
          </span>
          <span className={`rr-roll h-[19px] w-[19px] shrink-0 ${iconColor}`}>
            <span className="rr-roll-inner">
              <BrandMarkSmallIcon className="h-[19px] w-[19px]" />
            </span>
            <span className="rr-roll-clone" aria-hidden="true">
              <BrandMarkSmallIcon className="h-[19px] w-[19px]" />
            </span>
          </span>
        </div>
        <div className={`mt-2.5 text-[12px] font-medium leading-[1.3] ${subTextStyles}`}>
          <div>Alicia J.</div>
          <div>CEO, ACE-CPT</div>
        </div>
      </div>
    </Link>
  );
}
