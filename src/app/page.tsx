import { HomePageView } from "@/components/pages/views";
import { buildPageMetadata } from "@/lib/routes";

export const metadata = buildPageMetadata("en", "home");

export default function HomePage() {
  return <HomePageView locale="en" />;
}
