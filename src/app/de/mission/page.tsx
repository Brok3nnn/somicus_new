import { MissionPageView } from "@/components/pages/views";
import { buildPageMetadata } from "@/lib/routes";

export const metadata = buildPageMetadata("de", "mission");

export default function GermanMissionPage() {
  return <MissionPageView locale="de" />;
}
