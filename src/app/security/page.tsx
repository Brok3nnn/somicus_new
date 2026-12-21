import { SecurityPageView } from "@/components/pages/views";
import { buildPageMetadata } from "@/lib/routes";

export const metadata = buildPageMetadata("en", "security");

export default function SecurityPage() {
  return <SecurityPageView locale="en" />;
}
