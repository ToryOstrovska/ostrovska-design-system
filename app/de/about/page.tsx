import { textPageMetadata } from "@/lib/page-meta";
import { AboutPage } from "@/src/components/pages/AboutPage";

export const generateMetadata = () => textPageMetadata("de", "/about", "about");

/** Сторінка готова зі збірки: заглушка на час завантаження не потрібна. */
export const instant = false;

export default function Page() {
  return <AboutPage lang="de" />;
}
