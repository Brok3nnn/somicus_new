import { LegalPageView } from "@/components/pages/views";
import { buildPageMetadata } from "@/lib/routes";

export const metadata = buildPageMetadata("en", "imprint");

export default function ImprintPage() {
  return <LegalPageView locale="en" docId="imprint" />;
}
