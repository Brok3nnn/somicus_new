import { LEGAL_DOCS } from "@/content/legal";
import type { Locale } from "@/lib/site";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export function LegalPage({
  locale,
  docId,
}: {
  locale: Locale;
  docId: "imprint" | "privacy";
}) {
  const doc = LEGAL_DOCS[locale][docId];

  return (
    <div className="flex min-h-screen flex-col bg-[#080c0e] text-[#c4d0d4]">
      <SiteHeader locale={locale} mode="legal" legalDoc={docId} />

      <main
        id="main-content"
        className="mx-auto w-full max-w-[1160px] flex-1 px-5 pt-32 pb-24 sm:px-8 sm:pt-36 sm:pb-32"
      >
        <div className="max-w-[64ch]">
          <p className="text-[0.875rem] font-medium text-[#8f9fa5]">{doc.updated}</p>
          <h1 className="de-hyphen mt-2 text-[clamp(2rem,1.4rem+1.8vw,2.65rem)] leading-[1.1] font-semibold tracking-[-0.025em] text-[#f3f6f7]">
            {doc.title}
          </h1>
          <p className="mt-4 text-[1.0625rem] leading-[1.66] text-[#c4d0d4]">{doc.intro}</p>

          <div className="mt-12 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {doc.sections.map((section) => (
              <section key={section.heading} className="py-7">
                <h2 className="text-[1.125rem] font-semibold text-[#f3f6f7]">
                  {section.heading}
                </h2>
                <p className="mt-2.5 whitespace-pre-line text-[1.0625rem] leading-[1.66] text-[#c4d0d4]">
                  {section.body}
                </p>
              </section>
            ))}
          </div>
        </div>
      </main>

      <SiteFooter locale={locale} />
    </div>
  );
}
