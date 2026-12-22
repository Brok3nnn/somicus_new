import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { LEGAL_DOCS } from "@/content/legal";

export const metadata: Metadata = {
  title: "Privacy | Somicus",
  description: LEGAL_DOCS.en.privacy.intro,
  alternates: {
    canonical: "/en/privacy",
    languages: {
      de: "/datenschutz",
      en: "/en/privacy",
      "x-default": "/datenschutz",
    },
  },
};

export default function EnglishPrivacyPage() {
  return <LegalPage locale="en" docId="privacy" />;
}
