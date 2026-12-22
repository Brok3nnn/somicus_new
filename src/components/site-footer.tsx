import Link from "next/link";
import { SomicusLogo } from "@/components/somicus-logo";
import { homePath, legalPath, type Locale } from "@/lib/site";

export function SiteFooter({ locale }: { locale: Locale }) {
  const isDe = locale === "de";

  return (
    <footer className="border-t border-white/[0.08] bg-[#080c0e]">
      <div className="mx-auto flex max-w-[1160px] flex-col gap-5 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <Link
          href={homePath(locale)}
          aria-label={isDe ? "Somicus Startseite" : "Somicus Home"}
          className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9b72f6]"
        >
          <SomicusLogo tone="light" className="h-[18px]" />
        </Link>

        <div className="flex flex-wrap items-center gap-7 text-[0.875rem] font-medium text-[#8f9fa5]">
          <Link
            href={legalPath(locale, "imprint")}
            className="transition-colors duration-150 hover:text-[#f3f6f7]"
          >
            {isDe ? "Impressum" : "Imprint"}
          </Link>
          <Link
            href={legalPath(locale, "privacy")}
            className="transition-colors duration-150 hover:text-[#f3f6f7]"
          >
            {isDe ? "Datenschutz" : "Privacy"}
          </Link>
        </div>
      </div>
    </footer>
  );
}
