import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import { notFound } from "next/navigation";
import { getImageSize } from "@/lib/image-size";
import { pageMetadata } from "@/lib/seo";
import { getOtherWork, getPublishedWork, getWork } from "@/lib/work";
import { CaseView } from "@/src/components/sections/CaseView";

/** Сторінки готові зі збірки, а зайві адреси відсікає next.config.ts (`rewrites`): заглушка на час завантаження не потрібна. */
export const instant = false;

/** Next вимагає хоча б одну адресу. Поки опублікованих кейсів немає, це адреса, яка дає 404. */
const PLACEHOLDER = "nemaie-keisiv";

export async function generateStaticParams() {
  const work = await getPublishedWork();
  return work.length > 0 ? work.map(({ slug }) => ({ slug })) : [{ slug: PLACEHOLDER }];
}

/** Кейси змінюються лише зі збіркою. У dev кеш короткий: після збереження в Keystatic досить оновити сторінку. */
function caseCacheLife() {
  if (process.env.NODE_ENV === "development") cacheLife({ stale: 30, revalidate: 1, expire: 3600 });
  else cacheLife("max");
}

/** Назва, опис і картинка для вкладки й шерингу, або `null` для чернетки й неіснуючої адреси. */
async function getCaseMeta(slug: string) {
  "use cache";
  caseCacheLife();
  const work = await getWork(slug);
  if (!work) return null;
  return {
    title: `${work.title} — Вікторія Островська`,
    description: work.summary,
    // Без власної картинки — спільна (lib/seo.ts).
    image: work.ogImage ? { url: work.ogImage, ...(await getImageSize(work.ogImage)), alt: `Кейс «${work.title}»` } : undefined,
  };
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const meta = await getCaseMeta((await params).slug);
  return meta ? pageMetadata(meta) : {};
}

export default async function CasePage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  if (!(await getCaseMeta(slug))) notFound();
  return <Case slug={slug} />;
}

async function Case({ slug }: { slug: string }) {
  "use cache";
  caseCacheLife();

  const work = await getWork(slug);
  if (!work) return null;
  return <CaseView work={work} others={await getOtherWork(slug)} />;
}
