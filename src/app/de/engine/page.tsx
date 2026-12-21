import { EnginePageView } from "@/components/pages/views";
import { buildPageMetadata } from "@/lib/routes";

export const metadata = buildPageMetadata("de", "engine");

export default function GermanEnginePage() {
  return <EnginePageView locale="de" />;
}
