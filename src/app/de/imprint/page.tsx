import { LegalPageView } from "@/components/pages/views";
import { buildPageMetadata } from "@/lib/routes";

export const metadata = buildPageMetadata("de", "imprint");

export default function GermanImprintPage() {
  return <LegalPageView locale="de" docId="imprint" />;
}
