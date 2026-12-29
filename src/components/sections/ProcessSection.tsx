import Image from "next/image";
import { PROCESS_STEPS, type ProcessStep } from "@/data/repRepublic";
import {
  DumbbellDuotoneIcon,
  ProcessAssessmentIcon,
  ProcessFoundationIcon,
  ProcessGoalIcon,
  ProcessProgrammingIcon,
  ProcessResultsIcon,
  ProcessTabIcon,
} from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import { BlurRevealText } from "@/components/BlurRevealText";

function StepIcon({ iconKey, className }: { iconKey: ProcessStep["iconKey"]; className: string }) {
  switch (iconKey) {
    case "assessment":
      return <ProcessAssessmentIcon className={className} />;
    case "goal":
      return <ProcessGoalIcon className={className} />;
    case "foundation":
      return <ProcessFoundationIcon className={className} />;
    case "programming":
      return <ProcessProgrammingIcon className={className} />;
    case "coaching":
      return <DumbbellDuotoneIcon className={className} />;
    case "results":
      return <ProcessResultsIcon className={className} />;
  }
}

export function ProcessSection() {
  return (
    <section id="process" className="relative z-[6] w-full bg-[#FFF569] py-20 md:py-28">
      <div className="mx-auto max-w-[1160px] px-4 md:px-8">
        {/* Centered Header */}
        <Reveal>
          <div className="mx-auto flex max-w-[680px] flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 text-[15px] font-medium text-[#FF4400]">
              <ProcessTabIcon className="h-5 w-5" />
              <span>Process</span>
            </div>

            <h2 className="font-display mt-3 text-[52px] font-semibold leading-[0.95] tracking-[-0.04em] text-[#090909] md:text-[76px] lg:text-[88px]">
              <BlurRevealText text="Floor to Form" />
            </h2>

            <p className="mt-4 text-[16px] font-medium leading-[1.5] text-[#090909]/70">
              We make getting fit easy, safe, and fun, no experience needed.
            </p>
          </div>
        </Reveal>

        {/* 3x2 Alternating Grid */}
        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PROCESS_STEPS.map((step, idx) =>
            step.variant === "dark" ? (
              <Reveal key={step.number} delayMs={idx * 50}>
                <article className="group relative flex h-[360px] flex-col justify-between overflow-hidden rounded-[10px] bg-[#090909] p-5 text-white">
                  <Image
                    src={step.image.src}
                    alt={step.image.alt}
                    width={step.image.width}
                    height={step.image.height}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 360px"
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#090909]/80 via-[#090909]/45 to-[#090909]/25" />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between">
                      <StepIcon
                        iconKey={step.iconKey}
                        className="h-[30px] w-[30px] text-[#FFF569]"
                      />
                      <span className="text-[15px] font-medium text-[#FFF569]">
                        {step.number}
                      </span>
                    </div>

                    <h3 className="font-display mt-5 text-[28px] font-semibold leading-[1.1] tracking-[-0.02em] text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] font-medium leading-[1.45] text-white/85">
                      {step.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ) : (
              <Reveal key={step.number} delayMs={idx * 50}>
                <article className="group flex h-[360px] flex-col justify-between rounded-[10px] border border-[#090909]/35 bg-[#FFF569] p-5 text-[#090909]">
                  <div>
                    <div className="flex items-center justify-between">
                      <StepIcon
                        iconKey={step.iconKey}
                        className="h-[30px] w-[30px] text-[#FF4400]"
                      />
                      <span className="text-[15px] font-medium text-[#FF4400]">
                        {step.number}
                      </span>
                    </div>

                    <h3 className="font-display mt-5 text-[28px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#090909]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[15px] font-medium leading-[1.45] text-[#090909]/70">
                      {step.description}
                    </p>
                  </div>

                  <div className="mt-4 h-[170px] w-full overflow-hidden rounded-[8px] bg-[#090909]">
                    <Image
                      src={step.image.src}
                      alt={step.image.alt}
                      width={step.image.width}
                      height={step.image.height}
                      loading="eager"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 330px"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </article>
              </Reveal>
            )
          )}
        </div>
      </div>
    </section>
  );
}
