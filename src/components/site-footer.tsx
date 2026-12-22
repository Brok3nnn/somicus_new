import Link from "next/link";
import { SomicusLogo } from "@/components/somicus-logo";
import { CONTACT_EMAIL, homePath, legalPath, type Locale } from "@/lib/site";

export function SiteFooter({ locale }: { locale: Locale }) {
  const isDe = locale === "de";

  return (
    <footer className="border-t border-[#223238] bg-[#0a1012]">
      <div className="mx-auto flex max-w-[1160px] flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6">
          <Link
            href={homePath(locale)}
            aria-label={isDe ? "Somicus Startseite" : "Somicus Home"}
            className="group/logo inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9b72f6]"
          >
            <SomicusLogo tone="light" className="h-[19px]" />
          </Link>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="text-[0.9375rem] text-[#93a7ad] transition-colors duration-150 hover:text-[#f1f5f6]"
          >
            {CONTACT_EMAIL}
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-[0.9375rem] font-medium text-[#93a7ad]">
          <Link
            href={legalPath(locale, "imprint")}
            className="transition-colors duration-150 hover:text-[#f1f5f6]"
          >
            {isDe ? "Impressum" : "Imprint"}
          </Link>
          <Link
            href={legalPath(locale, "privacy")}
            className="transition-colors duration-150 hover:text-[#f1f5f6]"
          >
            {isDe ? "Datenschutz" : "Privacy"}
          </Link>
        </div>
      </div>
    </footer>
  );
}
