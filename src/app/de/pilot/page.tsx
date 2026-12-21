import { PilotPageView } from "@/components/pages/views";
import { buildPageMetadata } from "@/lib/routes";

export const metadata = buildPageMetadata("de", "pilot");

export default function GermanPilotPage() {
  return <PilotPageView locale="de" />;
}
