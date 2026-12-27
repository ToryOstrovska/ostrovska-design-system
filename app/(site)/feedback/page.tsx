import { textPageMetadata } from "@/lib/page-meta";
import { FeedbackPage } from "@/src/components/pages/FeedbackPage";

export const generateMetadata = () => textPageMetadata("uk", "/feedback", "feedback");

export default function Page() {
  return <FeedbackPage lang="uk" />;
}
