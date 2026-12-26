import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { cacheLife } from "next/cache";
import { typeset } from "@/lib/typography";
import { cardTags, getTagNames, getWorkList, tintClass, workCover, workScene } from "@/lib/work";
import { MotionMain } from "@/src/components/motion/MotionMain";
import { WorkArcade, type ArcadeCase } from "@/src/components/sections/WorkArcade";

export const metadata: Metadata = pageMetadata({
  title: "Мої роботи – Вікторія Островська",
  description:
    "Кейси UX/UI дизайнерки Вікторії Островської: що не працювало, що я змінила і чому.",
});

/** Список готовий зі збірки: заглушка на час завантаження не потрібна (як на сторінці кейсу). */
export const instant = false;

/** Опубліковані кейси з напрямом «Дизайн» за полем «Порядок». */
async function getCases(): Promise<ArcadeCase[]> {
  "use cache";
  // Як на сторінці кейсу: список змінюється лише зі збіркою, у dev — одразу після збереження в Keystatic.
  if (process.env.NODE_ENV === "development") cacheLife({ stale: 30, revalidate: 1, expire: 3600 });
  else cacheLife("max");

  const [work, tagNames] = await Promise.all([getWorkList("design"), getTagNames()]);

  return work.map(({ slug, entry }) => ({
    title: typeset(entry.title),
    href: `/work/${slug}`,
    summary: typeset(entry.summary),
    role: entry.role,
    details: [entry.year ? String(entry.year) : "", ...cardTags(entry.tags, tagNames)].filter(Boolean),
    scene: workScene(entry),
    cover: workCover(entry),
    tint: tintClass[entry.tint],
  }));
}

/** «Мої роботи» (docs/work.md, «Список робіт»). */
export default async function WorkPage() {
  return (
    <MotionMain className="flex-1 bg-grid-end under-header pt-6 pb-section-mobile md:pb-section-tablet lg:pb-section">
      <WorkArcade cases={await getCases()} />
    </MotionMain>
  );
}
