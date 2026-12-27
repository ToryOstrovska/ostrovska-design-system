import { notFound } from "next/navigation";
import { getText } from "@/i18n/server";
import type { Lang } from "@/lib/i18n";
import { getArcadeCases, getSitePages } from "@/lib/work-pages";
import { sectionPath } from "@/lib/work";
import { MotionMain } from "@/src/components/motion/MotionMain";
import { WorkArcade } from "@/src/components/sections/WorkArcade";
import { AutomationNote, WorkLink } from "@/src/components/sections/WorkLink";

/**
 * «Мої роботи» (/work) і «Мої автоматизації» (/automation): docs/work.md, «Список робіт». Під рамкою — посилання на сусідню сторінку.
 * Немає сторінки цією мовою (`readSitePages`) — 404, у продакшені ще й `rewrites`.
 */
export async function WorkListPage({ direction, lang }: { direction: "design" | "automation"; lang: Lang }) {
  const [cases, pages] = await Promise.all([getArcadeCases(direction, lang), getSitePages()]);
  if (!pages[sectionPath[direction]]?.includes(lang)) notFound();
  const text = getText(lang, "common");
  const sibling =
    direction === "automation" ? (
      <p>
        <WorkLink href="/work">{text.work.title}</WorkLink>
      </p>
    ) : (
      pages["/automation"]?.includes(lang) && <AutomationNote lang={lang} />
    );

  return (
    <MotionMain className="flex-1 bg-grid-end under-header pt-6 pb-section-mobile md:pb-section-tablet lg:pb-section">
      <WorkArcade title={direction === "design" ? text.work.title : text.automation.title} cases={cases} note={sibling} />
    </MotionMain>
  );
}
