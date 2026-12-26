import { notFound } from "next/navigation";
import { getOtherWork, getTagNames, getWork, type Work } from "@/lib/work";
import { getCaseMeta, workCacheLife } from "@/lib/work-pages";
import { CaseView } from "./CaseView";

type CaseAddress = { direction: Work["direction"]; slug: string };

/** Сторінка кейсу: /work/[slug] для дизайну, /automation/[slug] для автоматизації. Кейс іншого напряму — 404. */
export async function CasePage({ direction, slug }: CaseAddress) {
  if (!(await getCaseMeta(direction, slug))) notFound();
  return <Case direction={direction} slug={slug} />;
}

async function Case({ direction, slug }: CaseAddress) {
  "use cache";
  workCacheLife();

  const work = await getWork(slug, direction);
  if (!work) return null;
  const [others, tagNames] = await Promise.all([getOtherWork(slug), getTagNames()]);
  return <CaseView work={work} others={others} tagNames={tagNames} />;
}
