import { notFound } from "next/navigation";
import { getOtherWork, getTagNames, getWork, type Work } from "@/lib/work";
import { type Lang } from "@/lib/i18n";
import { getCaseMeta, workCacheLife } from "@/lib/work-pages";
import { CaseView } from "./CaseView";

type CaseAddress = { direction: Work["direction"]; slug: string; lang: Lang };

/** Сторінка кейсу: /work/[slug] для дизайну, /automation/[slug] для автоматизації. Кейс іншого напряму — 404. */
export async function CasePage({ direction, slug, lang }: CaseAddress) {
  if (!(await getCaseMeta(direction, slug, lang))) notFound();
  return <Case direction={direction} slug={slug} lang={lang} />;
}

async function Case({ direction, slug, lang }: CaseAddress) {
  "use cache";
  workCacheLife();

  const work = await getWork(slug, direction, lang);
  if (!work) return null;
  const [others, tagNames] = await Promise.all([getOtherWork(slug, lang), getTagNames(lang)]);
  return <CaseView work={work} others={others} tagNames={tagNames} lang={lang} />;
}
