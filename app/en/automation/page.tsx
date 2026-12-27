import { workListMetadata } from "@/lib/page-meta";
import { WorkListPage } from "@/src/components/pages/WorkListPage";

export const generateMetadata = () => workListMetadata("en", "automation");

/** Список готовий зі збірки: заглушка на час завантаження не потрібна (як на /work). */
export const instant = false;

export default function Page() {
  return <WorkListPage direction="automation" lang="en" />;
}
