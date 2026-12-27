import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { uiText } from "@/lib/ui-text";
import { getArcadeCases, hasAutomation } from "@/lib/work-pages";
import { MotionMain } from "@/src/components/motion/MotionMain";
import { WorkArcade } from "@/src/components/sections/WorkArcade";
import { AutomationNote } from "@/src/components/sections/WorkLink";

export const metadata: Metadata = pageMetadata({
  title: "Мої роботи – Вікторія Островська",
  path: "/work",
  description:
    "Кейси UX/UI дизайнерки Вікторії Островської: що не працювало, що я змінила і чому.",
});

/** Список готовий зі збірки: заглушка на час завантаження не потрібна (як на сторінці кейсу). */
export const instant = false;

/** «Мої роботи» (docs/work.md, «Список робіт»). */
export default async function WorkPage() {
  const [cases, automation] = await Promise.all([getArcadeCases("design"), hasAutomation()]);
  return (
    <MotionMain className="flex-1 bg-grid-end under-header pt-6 pb-section-mobile md:pb-section-tablet lg:pb-section">
      <WorkArcade title={uiText.work.title} cases={cases} note={automation && <AutomationNote />} />
    </MotionMain>
  );
}
