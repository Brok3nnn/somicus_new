import Link from "next/link";
import { SomicusLogo } from "@/components/somicus-logo";
import { homePath, legalPath, type Locale } from "@/lib/site";

export function SiteFooter({ locale }: { locale: Locale }) {
  const isDe = locale === "de";

  return (
    <footer className="bg-white px-5 pt-20 pb-10 sm:px-10">
      <Link
        href={homePath(locale)}
        aria-label={isDe ? "Somicus Startseite" : "Somicus Home"}
        className="block"
      >
        <SomicusLogo tone="dark" className="!h-auto w-full" />
      </Link>
      <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-[1rem] font-medium">
        <Link href={legalPath(locale, "imprint")} className="py-1 hover:text-violet">
          {isDe ? "Impressum" : "Imprint"}
        </Link>
        <Link href={legalPath(locale, "privacy")} className="py-1 hover:text-violet">
          {isDe ? "Datenschutz" : "Privacy"}
        </Link>
      </div>
    </footer>
  );
}
