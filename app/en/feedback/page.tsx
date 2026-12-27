import { textPageMetadata } from "@/lib/page-meta";
import { FeedbackPage } from "@/src/components/pages/FeedbackPage";

export const generateMetadata = () => textPageMetadata("en", "/feedback", "feedback");

export default function Page() {
  return <FeedbackPage lang="en" />;
}
