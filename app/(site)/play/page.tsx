import { textPageMetadata } from "@/lib/page-meta";
import { PlayPage } from "@/src/components/pages/PlayPage";

export const generateMetadata = async () => ({ ...(await textPageMetadata("uk", "/play", "play")), robots: { index: false } });

export default function Page() {
  return <PlayPage lang="uk" />;
}
