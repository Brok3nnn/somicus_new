import type { LandingCopy } from "@/content/copy";
import { CONTACT_EMAIL } from "@/lib/site";

export function PilotContact({ copy }: { copy: LandingCopy["pilot"]["contact"] }) {
  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(copy.mailSubject)}&body=${encodeURIComponent(copy.mailBody)}`;

  return (
    <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-14">
      <p className="max-w-[24em] text-[1.5rem] leading-[1.3] text-balance sm:text-[1.75rem] font-semibold tracking-[-0.02em]">
        {copy.hint}
      </p>
      <div className="flex shrink-0 flex-wrap items-center gap-x-6 gap-y-4">
        <a
          href={mailtoHref}
          className="inline-flex min-h-[56px] items-center rounded-full bg-white px-7 text-[1.0625rem] font-semibold text-ink transition-colors duration-150 hover:bg-lilac focus-visible:outline-white"
        >
          {copy.button}
        </a>
        <a
          href={mailtoHref}
          className="py-2 text-[1.0625rem] font-medium underline decoration-2 underline-offset-4 hover:text-mid"
        >
          {CONTACT_EMAIL}
        </a>
      </div>
    </div>
  );
}
