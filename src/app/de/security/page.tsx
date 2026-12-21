import { SecurityPageView } from "@/components/pages/views";
import { buildPageMetadata } from "@/lib/routes";

export const metadata = buildPageMetadata("de", "security");

export default function GermanSecurityPage() {
  return <SecurityPageView locale="de" />;
}
