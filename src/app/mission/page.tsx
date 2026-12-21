import { MissionPageView } from "@/components/pages/views";
import { buildPageMetadata } from "@/lib/routes";

export const metadata = buildPageMetadata("en", "mission");

export default function MissionPage() {
  return <MissionPageView locale="en" />;
}
