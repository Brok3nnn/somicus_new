import { PilotPageView } from "@/components/pages/views";
import { buildPageMetadata } from "@/lib/routes";

export const metadata = buildPageMetadata("en", "pilot");

export default function PilotPage() {
  return <PilotPageView locale="en" />;
}
