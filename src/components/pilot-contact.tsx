import type { LandingCopy } from "@/content/copy";
import { CONTACT_EMAIL } from "@/lib/site";

export function PilotContact({ copy }: { copy: LandingCopy["pilot"]["contact"] }) {
  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(copy.mailSubject)}&body=${encodeURIComponent(copy.mailBody)}`;

  return (
    <div className="rounded-2xl border border-white/[0.09] bg-[#0d1316] p-8 sm:p-10">
      <p className="max-w-[42ch] text-[1.125rem] leading-[1.58] font-medium text-[#eef3f5]">
        {copy.hint}
      </p>

      <div className="mt-8">
        <a
          href={mailtoHref}
          className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#f3f6f7] px-7 py-2.5 text-[0.9375rem] font-medium text-[#080c0e] transition-colors duration-150 hover:bg-[#ffffff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9b72f6]"
        >
          {copy.button}
        </a>
      </div>

      <p className="mt-5 text-[0.875rem] text-[#8f9fa5]">
        <a
          href={mailtoHref}
          className="transition-colors duration-150 hover:text-[#f3f6f7] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9b72f6]"
        >
          {CONTACT_EMAIL}
        </a>
      </p>
    </div>
  );
}
