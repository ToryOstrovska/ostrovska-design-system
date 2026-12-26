import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { cacheLife } from "next/cache";
import { typeset } from "@/lib/typography";
import { getTagNames, getWorkList, tintClass, workCover } from "@/lib/work";
import { WorkSpreads, type WorkSpread } from "@/src/components/sections/WorkSpreads";

export const metadata: Metadata = pageMetadata({
  title: "Мої роботи — Вікторія Островська",
  description:
    "Кейси UX/UI дизайнерки Вікторії Островської: що не працювало, що я змінила і чому.",
});

/** Список готовий зі збірки: заглушка на час завантаження не потрібна (як на сторінці кейсу). */
export const instant = false;

/** Опубліковані кейси з напрямом «Дизайн» за полем «Порядок». */
async function getSpreads(): Promise<WorkSpread[]> {
  "use cache";
  // Як на сторінці кейсу: список змінюється лише зі збіркою, у dev — одразу після збереження в Keystatic.
  if (process.env.NODE_ENV === "development") cacheLife({ stale: 30, revalidate: 1, expire: 3600 });
  else cacheLife("max");

  const [work, tagNames] = await Promise.all([getWorkList("design"), getTagNames()]);

  return work.map(({ slug, entry }) => ({
    title: typeset(entry.title),
    href: `/work/${slug}`,
    summary: typeset(entry.summary),
    tags: entry.tags.map((tag) => tagNames[tag ?? ""]).filter(Boolean),
    note: typeset(entry.cardNote),
    meta: [entry.role, entry.year].filter(Boolean).join(" · "),
    cover: workCover(entry),
    tint: tintClass[entry.tint],
  }));
}

/** «Мої роботи» (docs/work.md, «Список робіт»). */
export default async function WorkPage() {
  return (
    <main className="flex-1 bg-grid-end py-6 md:py-8 lg:pt-10 lg:pb-section">
      <WorkSpreads spreads={await getSpreads()} />
    </main>
  );
}
