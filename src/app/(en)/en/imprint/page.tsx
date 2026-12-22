import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { LEGAL_DOCS } from "@/content/legal";

export const metadata: Metadata = {
  title: "Imprint | Somicus",
  description: LEGAL_DOCS.en.imprint.intro,
  alternates: {
    canonical: "/en/imprint",
    languages: {
      de: "/impressum",
      en: "/en/imprint",
      "x-default": "/impressum",
    },
  },
};

export default function EnglishImprintPage() {
  return <LegalPage locale="en" docId="imprint" />;
}
