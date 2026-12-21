import { WorkflowPageView } from "@/components/pages/views";
import { buildPageMetadata } from "@/lib/routes";

export const metadata = buildPageMetadata("de", "workflow");

export default function GermanWorkflowPage() {
  return <WorkflowPageView locale="de" />;
}
