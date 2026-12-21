import { WorkflowPageView } from "@/components/pages/views";
import { buildPageMetadata } from "@/lib/routes";

export const metadata = buildPageMetadata("en", "workflow");

export default function WorkflowPage() {
  return <WorkflowPageView locale="en" />;
}
