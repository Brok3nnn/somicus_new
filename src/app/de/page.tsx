import { HomePageView } from "@/components/pages/views";
import { buildPageMetadata } from "@/lib/routes";

export const metadata = buildPageMetadata("de", "home");

export default function GermanHomePage() {
  return <HomePageView locale="de" />;
}
