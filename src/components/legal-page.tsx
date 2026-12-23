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
    <div className="flex min-h-screen flex-col bg-white text-body">
      <SiteHeader locale={locale} mode="legal" legalDoc={docId} />

      <main
        id="main-content"
        className="mx-auto w-full  flex-1 px-5 pt-32 pb-24 sm:px-10 sm:pt-36 sm:pb-32"
      >
        <div className="max-w-[64ch]">
          <p className="text-[0.875rem] font-medium text-body">{doc.updated}</p>
          <h1 className="de-hyphen mt-2 text-[clamp(2rem,1.4rem+1.8vw,2.65rem)] leading-[1.1] font-bold tracking-[-0.035em] text-ink">
            {doc.title}
          </h1>
          <p className="mt-4 text-[1.0625rem] leading-[1.66] text-body">{doc.intro}</p>

          <div className="mt-12">
            {doc.sections.map((section) => (
              <section key={section.heading} className="py-5">
                <h2 className="text-[1.125rem] font-semibold text-ink">
                  {section.heading}
                </h2>
                <p className="mt-2.5 whitespace-pre-line text-[1.0625rem] leading-[1.66] text-body">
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
