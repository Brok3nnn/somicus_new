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
    <div className="flex min-h-screen flex-col bg-[#0a1012] text-[#c7d3d6]">
      <SiteHeader locale={locale} mode="legal" legalDoc={docId} />

      <main className="mx-auto w-full max-w-[1160px] flex-1 px-5 pt-28 pb-20 sm:px-8 sm:pt-32 sm:pb-28">
        <div className="max-w-[65ch]">
          <p className="text-[0.9375rem] font-medium text-[#93a7ad]">{doc.updated}</p>
          <h1 className="de-hyphen mt-2 text-[clamp(2rem,1.4rem+1.8vw,2.75rem)] leading-[1.1] font-semibold tracking-[-0.02em] text-[#f1f5f6]">
            {doc.title}
          </h1>
          <p className="mt-4 text-[1.0625rem] leading-[1.65] text-[#c7d3d6]">{doc.intro}</p>

          <div className="mt-10 divide-y divide-[#223238] border-y border-[#223238]">
            {doc.sections.map((section) => (
              <section key={section.heading} className="py-6">
                <h2 className="text-[1.125rem] font-semibold text-[#f1f5f6]">
                  {section.heading}
                </h2>
                <p className="mt-2 whitespace-pre-line text-[1.0625rem] leading-[1.65] text-[#c7d3d6]">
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
