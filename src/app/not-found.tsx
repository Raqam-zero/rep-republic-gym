import { RollingButton } from "@/components/RollingButton";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] w-full flex-col items-center justify-center bg-[#FFF569] px-4 py-24 text-center text-[#090909]">
      <div className="text-[15px] font-medium text-[#FF4400]">404</div>
      <h1 className="font-display mt-2 text-[56px] font-semibold leading-[0.95] tracking-[-0.04em] md:text-[88px]">
        Page Not Found
      </h1>
      <p className="mt-4 max-w-[420px] text-[16px] font-medium text-[#090909]/70">
        The page you&apos;re looking for doesn&apos;t exist. Head back to the training
        floor.
      </p>
      <div className="mt-8">
        <RollingButton href="/" variant="primary" className="h-12 px-8">
          Back to Home
        </RollingButton>
      </div>
    </section>
  );
}
