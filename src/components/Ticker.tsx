import {
  BoxingGloveIcon,
  DumbbellDuotoneIcon,
  StarDuotoneIcon,
  ThunderIcon,
} from "@/components/icons";

const ORANGE_PHRASES = [
  { text: "PUSH YOUR LIMITS", icon: "thunder" as const },
  { text: "SHOW UP  •  LIFT  •  REPEAT", icon: "dumbbell" as const },
  { text: "JOIN THE REPUBLIC", icon: "boxing" as const },
];

export function OrangeTicker() {
  const repeated = [...ORANGE_PHRASES, ...ORANGE_PHRASES, ...ORANGE_PHRASES, ...ORANGE_PHRASES];

  return (
    <div
      className="relative z-[7] w-full overflow-hidden bg-[#FF4400] text-[#FFF569]"
      aria-label="Rep Republic motto ticker"
    >
      <div className="rr-marquee-track flex h-16 items-center">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0 items-center" aria-hidden={dup === 1}>
            {repeated.map((item, idx) => (
              <div key={`${dup}-${idx}`} className="flex items-center">
                <span className="font-display whitespace-nowrap px-7 text-[22px] font-semibold uppercase leading-none tracking-[-0.02em] md:text-[25px]">
                  {item.text}
                </span>
                <span className="flex shrink-0 items-center justify-center text-[#FFF569]">
                  {item.icon === "thunder" && <ThunderIcon className="h-[34px] w-[34px] md:h-[38px] md:w-[38px]" />}
                  {item.icon === "dumbbell" && <DumbbellDuotoneIcon className="h-[34px] w-[34px] md:h-[38px] md:w-[38px]" />}
                  {item.icon === "boxing" && <BoxingGloveIcon className="h-[34px] w-[34px] md:h-[38px] md:w-[38px]" />}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

const TRIAL_PHRASES = [
  { text: "FREE 3-DAY TRIAL - NO CARD NEEDED", icon: "star" as const },
  { text: "ONLY 12 SPOTS LEFT", icon: "dumbbell" as const },
];

export function YellowTrialTicker() {
  const repeated = [...TRIAL_PHRASES, ...TRIAL_PHRASES, ...TRIAL_PHRASES, ...TRIAL_PHRASES];

  return (
    <div
      className="relative w-full overflow-hidden bg-[#FFF569] text-[#FF4400]"
      aria-label="Free 3-day trial announcement"
    >
      <div className="rr-marquee-track-reverse flex h-16 items-center">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0 items-center" aria-hidden={dup === 1}>
            {repeated.map((item, idx) => (
              <div key={`${dup}-${idx}`} className="flex items-center">
                <span className="font-display whitespace-nowrap px-7 text-[22px] font-semibold uppercase leading-none tracking-[-0.02em] md:text-[28px]">
                  {item.text}
                </span>
                <span className="flex shrink-0 items-center justify-center text-[#FF4400]">
                  {item.icon === "star" ? (
                    <StarDuotoneIcon className="h-[34px] w-[34px] md:h-[38px] md:w-[38px]" />
                  ) : (
                    <DumbbellDuotoneIcon className="h-[34px] w-[34px] md:h-[38px] md:w-[38px]" />
                  )}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
