import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { LEGAL_DOCS } from "@/content/legal";

export const metadata: Metadata = {
  title: "Datenschutz | Somicus",
  description: LEGAL_DOCS.de.privacy.intro,
  alternates: {
    canonical: "/datenschutz",
    languages: {
      de: "/datenschutz",
      en: "/en/privacy",
      "x-default": "/datenschutz",
    },
  },
};

export default function DatenschutzPage() {
  return <LegalPage locale="de" docId="privacy" />;
}
