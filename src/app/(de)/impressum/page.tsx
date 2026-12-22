import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { LEGAL_DOCS } from "@/content/legal";

export const metadata: Metadata = {
  title: "Impressum | Somicus",
  description: LEGAL_DOCS.de.imprint.intro,
  alternates: {
    canonical: "/impressum",
    languages: {
      de: "/impressum",
      en: "/en/imprint",
      "x-default": "/impressum",
    },
  },
};

export default function ImpressumPage() {
  return <LegalPage locale="de" docId="imprint" />;
}
