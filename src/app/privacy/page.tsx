export const metadata = {
  title: "Privacy Policy — Rep Republic",
  description: "Privacy policy for Rep Republic gym clubs and digital services.",
};

export default function PrivacyPage() {
  return (
    <div className="w-full bg-[#FFF569] py-20 text-[#090909] md:py-28">
      <div className="mx-auto max-w-[820px] px-4 md:px-8">
        <div className="text-[15px] font-medium text-[#FF4400]">Legal</div>
        <h1 className="font-display mt-3 text-[48px] font-semibold leading-[0.98] tracking-[-0.04em] md:text-[72px]">
          Privacy Policy
        </h1>
        <p className="mt-4 text-[15px] font-medium text-[#090909]/65">
          Last updated: January 2026
        </p>

        <div className="mt-10 space-y-8 border-t border-[#090909]/25 pt-8 text-[16px] font-medium leading-[1.65] text-[#090909]/85">
          <section>
            <h2 className="font-display text-[26px] font-semibold text-[#090909]">
              1. Information We Collect
            </h2>
            <p className="mt-2">
              When you inquire about a membership, book a free 3-day trial, or schedule a
              coaching assessment at Rep Republic, we collect only the contact details and
              training preferences you voluntarily provide.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[26px] font-semibold text-[#090909]">
              2. How We Use Your Information
            </h2>
            <p className="mt-2">
              We use your details solely to coordinate your gym club visits, match you
              with certified coaches, and share relevant membership updates. We never sell
              member information to third parties.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[26px] font-semibold text-[#090909]">
              3. Contact
            </h2>
            <p className="mt-2">
              For any privacy inquiries or data removal requests, please reach out via our
              Contact page or visit any Rep Republic location in New York or Miami.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
