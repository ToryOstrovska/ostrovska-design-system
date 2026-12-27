import { workListMetadata } from "@/lib/page-meta";
import { WorkListPage } from "@/src/components/pages/WorkListPage";

export const generateMetadata = () => workListMetadata("de", "design");

/** Список готовий зі збірки: заглушка на час завантаження не потрібна (як на сторінці кейсу). */
export const instant = false;

export default function Page() {
  return <WorkListPage direction="design" lang="de" />;
}
