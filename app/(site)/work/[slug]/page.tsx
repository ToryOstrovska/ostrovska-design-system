import type { Node } from "@markdoc/markdoc";
import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import { notFound } from "next/navigation";
import { SketchbookSheet } from "@/components/SketchbookSheet/SketchbookSheet";
import { getImageSize } from "@/lib/image-size";
import { pageMetadata } from "@/lib/seo";
import { typeset } from "@/lib/typography";
import { uiText } from "@/lib/ui-text";
import { getNextWork, getPublishedWork, getWork, platformLabel, statusLabel, tintClass, typeLabel, workCover } from "@/lib/work";
import { splitSections } from "@/lib/work-sections";
import { CaseContent, CaseSection } from "@/src/components/sections/CaseBody";
import { CaseHeader } from "@/src/components/sections/CaseHeader";
import { CaseLinks } from "@/src/components/sections/CaseLinks";
import { CaseToc } from "@/src/components/sections/CaseToc";
import { NextCase } from "@/src/components/sections/NextCase";
import { pageContainer } from "@/src/components/sections/layout";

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

/** Сторінка кейсу: аркуш скетчбука на клітинці, шапка, липкий зміст і розділи (docs/work.md). */
async function Case({ slug }: { slug: string }) {
  "use cache";
  caseCacheLife();

  const work = await getWork(slug);
  if (!work) return null;
  const next = await getNextWork(slug);

  const { intro, sections } = splitSections(
    // Keystatic тримає власну копію @markdoc/markdoc: вузли ті самі, різняться лише типи версій.
    work.content.node as unknown as Node,
  );
  const ending = (
    <>
      <CaseLinks prototypeUrl={work.prototypeUrl} behanceUrl={work.behanceUrl} />
      {work.disclaimer && <p className="text-small text-ink-muted">{typeset(work.disclaimer, { wide: true })}</p>}
    </>
  );
  const facts = [
    { label: uiText.case.facts.role, value: work.role },
    { label: uiText.case.facts.team, value: work.team },
    { label: uiText.case.facts.platform, value: platformLabel(work.platform) },
    { label: uiText.case.facts.duration, value: work.duration },
    { label: uiText.case.facts.status, value: statusLabel(work.status) },
  ]
    .filter(({ value }) => value)
    .map(({ label, value }) => ({ label, value: typeset(value) }));

  return (
    // Поле довкола аркуша: 8 на телефоні, 32 на планшеті, 72 з lg.
    <main className="flex-1 bg-grid-end px-2 pt-6 pb-12 md:px-gutter-tablet lg:px-gutter lg:pt-10 lg:pb-section">
      <div className={pageContainer}>
        <SketchbookSheet className="flex flex-col gap-12 px-4 pt-10 pb-8 text-pretty md:px-8 md:pt-12 md:pb-section-tablet xl:gap-gutter xl:px-gutter xl:pb-gutter">
          <CaseHeader
            title={typeset(work.title)}
            kicker={[uiText.case.kicker, typeLabel(work.type), work.year].filter(Boolean).join(" · ")}
            summary={typeset(work.summary)}
            facts={facts}
            cover={workCover(work)}
            tint={tintClass[work.tint]}
          />

          <div className="flex flex-col gap-10 lg:flex-row lg:gap-8 xl:gap-gutter">
            {sections.length > 0 && (
              <div className="lg:w-44 lg:shrink-0">
                <CaseToc items={sections.map(({ id, title }) => ({ id, title }))} />
              </div>
            )}
            <div className="flex min-w-0 flex-1 flex-col gap-18 xl:gap-30">
              {intro.length > 0 && (
                <div className="flex flex-col gap-8">
                  <CaseContent nodes={intro} tint={tintClass[work.tint]} />
                </div>
              )}
              {sections.map((section, index) => (
                <CaseSection key={section.id} section={section} tint={tintClass[work.tint]}>
                  {index === sections.length - 1 && ending}
                </CaseSection>
              ))}
              {sections.length === 0 && ending}
            </div>
          </div>

          {next && (
            <NextCase
              title={typeset(next.entry.title)}
              summary={typeset(next.entry.summary)}
              href={`/work/${next.slug}`}
              cover={workCover(next.entry)}
              tint={tintClass[next.entry.tint]}
            />
          )}
        </SketchbookSheet>
      </div>
    </main>
  );
}
