import { LegalPageView } from "@/components/pages/views";
import { buildPageMetadata } from "@/lib/routes";

export const metadata = buildPageMetadata("de", "privacy");

export default function GermanPrivacyPage() {
  return <LegalPageView locale="de" docId="privacy" />;
}
