import { textPageMetadata } from "@/lib/page-meta";
import { PlayPage } from "@/src/components/pages/PlayPage";

export const generateMetadata = () => textPageMetadata("en", "/play", "play");

export default function Page() {
  return <PlayPage />;
}
