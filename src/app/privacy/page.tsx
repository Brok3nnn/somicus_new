import { LegalPageView } from "@/components/pages/views";
import { buildPageMetadata } from "@/lib/routes";

export const metadata = buildPageMetadata("en", "privacy");

export default function PrivacyPage() {
  return <LegalPageView locale="en" docId="privacy" />;
}
