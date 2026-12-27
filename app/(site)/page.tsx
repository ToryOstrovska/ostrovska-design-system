import { textPageMetadata } from "@/lib/page-meta";
import { HomePage } from "@/src/components/pages/HomePage";

export const generateMetadata = () => textPageMetadata("uk", "/", "home");

/** Сторінка готова зі збірки: заглушка на час завантаження не потрібна. */
export const instant = false;

export default function Page() {
  return <HomePage lang="uk" />;
}
