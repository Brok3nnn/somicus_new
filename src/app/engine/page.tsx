import { EnginePageView } from "@/components/pages/views";
import { buildPageMetadata } from "@/lib/routes";

export const metadata = buildPageMetadata("en", "engine");

export default function EnginePage() {
  return <EnginePageView locale="en" />;
}
