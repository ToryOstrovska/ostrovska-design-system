import { cacheLife } from "next/cache";
import type { ArcadeCase } from "@/src/components/sections/WorkArcade";
import { getImageSize } from "./image-size";
import { getTagNames, getWork, getWorkList, workCard, workDetails, workHref, type Work } from "./work";

type Direction = Work["direction"];

/** Дані сторінок /work, /automation, їхніх кейсів і головної: спільні для обох напрямів. */

/** Next вимагає хоча б одну адресу. Поки кейсів цього напряму немає, це адреса, яка дає 404. */
const PLACEHOLDER = "nemaie-keisiv";

/** Кейси змінюються лише зі збіркою. У dev кеш короткий: після збереження в Keystatic досить оновити сторінку.
 * `stale` — від 5 хв: з меншим Next не бере дані в оболонку сторінки й попереджає про це на кожній сторінці з шапкою. */
export function workCacheLife() {
  if (process.env.NODE_ENV === "development") cacheLife({ stale: 300, revalidate: 1, expire: 3600 });
  else cacheLife("max");
}

export async function caseParams(direction: Direction) {
  const work = await getWorkList(direction);
  return work.length > 0 ? work.map(({ slug }) => ({ slug })) : [{ slug: PLACEHOLDER }];
}

/** Чи є опублікований кейс автоматизації: без нього немає ні /automation, ні посилань на неї. */
export async function hasAutomation() {
  "use cache";
  workCacheLife();
  return (await getWorkList("automation")).length > 0;
}

/** Список для «Ігрового автомата»: опубліковані кейси напряму за полем «Порядок». */
export async function getArcadeCases(direction: Direction): Promise<ArcadeCase[]> {
  "use cache";
  workCacheLife();
  const [work, tagNames] = await Promise.all([getWorkList(direction), getTagNames()]);
  return work.map((item) => ({
    ...workCard(item),
    role: item.entry.role,
    details: workDetails(item, tagNames),
  }));
}

/** Перші два дизайн-кейси для головної й скільки їх опубліковано разом. */
export async function getFeaturedWork() {
  "use cache";
  workCacheLife();
  const work = await getWorkList("design");
  return { cases: work.slice(0, 2).map(workCard), total: work.length };
}

/** Назва, опис, адреса й картинка для вкладки й шерингу, або `null`: чернетка, неіснуюча адреса чи кейс іншого напряму. */
export async function getCaseMeta(direction: Direction, slug: string) {
  "use cache";
  workCacheLife();
  const work = await getWork(slug, direction);
  if (!work) return null;
  return {
    title: `${work.title} – Вікторія Островська`,
    description: work.summary,
    path: workHref(direction, slug),
    // Без власної картинки — спільна (lib/seo.ts).
    image: work.ogImage ? { url: work.ogImage, ...(await getImageSize(work.ogImage)), alt: `Кейс «${work.title}»` } : undefined,
  };
}
