import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import { uiText } from "@/lib/ui-text";
import { getArcadeCases } from "@/lib/work-pages";
import { MotionMain } from "@/src/components/motion/MotionMain";
import { WorkArcade } from "@/src/components/sections/WorkArcade";
import { WorkLink } from "@/src/components/sections/WorkLink";

export const metadata: Metadata = pageMetadata({
  title: "Мої автоматизації – Вікторія Островська",
  description: "Кейси Вікторії Островської з автоматизації рутини: n8n і AI.",
  path: "/automation",
});

/** Список готовий зі збірки: заглушка на час завантаження не потрібна (як на /work). */
export const instant = false;

/** «Мої автоматизації» (docs/work.md, «Автоматизації»). Без опублікованих кейсів — 404 (у продакшені ще й `rewrites`). */
export default async function AutomationPage() {
  const cases = await getArcadeCases("automation");
  if (cases.length === 0) notFound();
  return (
    <MotionMain className="flex-1 bg-grid-end under-header pt-6 pb-section-mobile md:pb-section-tablet lg:pb-section">
      <WorkArcade
        title={uiText.automation.title}
        cases={cases}
        note={
          <p>
            <WorkLink href="/work">{uiText.work.title}</WorkLink>
          </p>
        }
      />
    </MotionMain>
  );
}
