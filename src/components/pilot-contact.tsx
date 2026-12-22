"use client";

import { useState } from "react";
import { Check, Copy, Mail } from "lucide-react";
import type { LandingCopy } from "@/content/copy";
import { CONTACT_EMAIL } from "@/lib/site";

export function PilotContact({ copy }: { copy: LandingCopy["pilot"]["contact"] }) {
  const [copied, setCopied] = useState(false);

  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(copy.mailSubject)}&body=${encodeURIComponent(copy.mailBody)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: focus mailto directly if clipboard is unavailable
      window.location.href = mailtoHref;
    }
  };

  return (
    <div className="border border-[#223238] bg-[#10191c] p-6 sm:p-8">
      <p className="text-[0.875rem] font-medium text-[#93a7ad]">{copy.label}</p>

      <a
        href={mailtoHref}
        className="mt-3 block break-all text-[clamp(1.25rem,1.05rem+0.9vw,1.75rem)] leading-[1.2] font-semibold tracking-[-0.015em] text-[#f1f5f6] underline decoration-[#354c54] decoration-1 underline-offset-8 transition-colors duration-150 hover:text-[#b698fa] hover:decoration-[#9b72f6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9b72f6]"
      >
        {CONTACT_EMAIL}
      </a>

      <p className="mt-5 max-w-[48ch] text-[1.0625rem] leading-[1.6] text-[#c7d3d6]">
        {copy.hint}
      </p>

      <div className="mt-7 flex flex-wrap items-center gap-3">
        <a
          href={mailtoHref}
          className="inline-flex min-h-[46px] items-center justify-center gap-2.5 bg-[#f1f5f6] px-6 py-3 text-[1rem] font-medium text-[#0a1012] transition-colors duration-150 hover:bg-[#ffffff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9b72f6]"
        >
          <Mail className="size-4" aria-hidden="true" />
          {copy.button}
        </a>

        <button
          type="button"
          onClick={() => void handleCopy()}
          className="inline-flex min-h-[46px] items-center justify-center gap-2 border border-[#354c54] bg-[#0a1012] px-5 py-3 text-[0.9375rem] font-medium text-[#f1f5f6] transition-colors duration-150 hover:border-[#93a7ad] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9b72f6]"
        >
          {copied ? (
            <>
              <Check className="size-4 text-[#b698fa]" aria-hidden="true" />
              {copy.copied}
            </>
          ) : (
            <>
              <Copy className="size-4 text-[#93a7ad]" aria-hidden="true" />
              {copy.copyButton}
            </>
          )}
        </button>
      </div>
    </div>
  );
}
