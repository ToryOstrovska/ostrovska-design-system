import type { Node } from "@markdoc/markdoc";
import { BackToTop } from "@/components/BackToTop/BackToTop";
import { SketchbookSheet } from "@/components/SketchbookSheet/SketchbookSheet";
import { typeset } from "@/lib/typography";
import { getText } from "@/i18n/server";
import type { Lang } from "@/lib/i18n";
import { sectionPath, tintClass, workCard, workCover, workDetails, workIntro, workScene, type OtherWorkEntry, type Work } from "@/lib/work";
import { splitSections } from "@/lib/work-sections";
import { MotionMain } from "../motion/MotionMain";
import { CaseContent, CaseSection } from "./CaseBody";
import { CaseHeader } from "./CaseHeader";
import { CaseLinks } from "./CaseLinks";
import { CaseToc } from "./CaseToc";
import { CaseTocButton } from "./CaseTocButton";
import { OtherWork } from "./OtherWork";
import { pageContainer } from "./layout";
import { StarLayer } from "./StarLayer";

/** Зірочки в полі довкола аркуша (docs/layout.md, «Зірочки»): до `md` — лише над і під ним, далі — по всій висоті. */
const stars = [
  "md:hidden right-3 -top-4 size-1.5 text-decor-star-2",
  "md:hidden left-3 -bottom-7 size-1.5 text-decor-star-3",
  "hidden md:block -left-5 top-24 size-1.5 text-decor-star-4 lg:-left-11 lg:size-3",
  "hidden md:block -right-5 top-1/6 size-3 text-decor-star-2 lg:-right-10 lg:size-3.75",
  "hidden md:block -left-5 top-1/3 size-3 text-decor-star-3 lg:-left-12",
  "hidden md:block -right-4 top-1/2 size-1.5 text-decor-star-1 lg:-right-11 lg:size-3",
  "hidden md:block -left-4 top-2/3 size-1.5 text-decor-star-2 lg:-left-9",
  "hidden md:block -right-5 top-5/6 size-3 text-decor-star-4 lg:-right-12",
];

/**
 * Вміст сторінки кейсу: аркуш скетчбука на клітинці, шапка, липкий зміст і розділи (docs/work.md).
 * Спільний для /work/[slug], /automation/[slug] і превʼю чернетки.
 */
export function CaseView({
  work,
  others,
  tagNames,
  lang,
  underHeader = true,
}: {
  work: Work;
  others: OtherWorkEntry[];
  /** Назви тегів за адресою (`getTagNames`), для «Інших робіт». */
  tagNames: Record<string, string>;
  lang: Lang;
  /** Клітинка починається під шапкою. `false` — над кейсом є плашка превʼю. */
  underHeader?: boolean;
}) {
  const text = getText(lang, "work");
  const { labels } = text;
  const { intro, sections } = splitSections(
    // Keystatic тримає власну копію @markdoc/markdoc: вузли ті самі, різняться лише типи версій.
    work.content.node as unknown as Node,
  );
  const tint = tintClass[work.tint];
  const scene = workScene(work);
  // Є обкладинка-сцена — мокап уже на початку, тож у тексті скріни чисті.
  const look = { tint, frames: !scene, demo: work.direction === "automation", lang };
  const disclaimer = work.disclaimer ? typeset(work.disclaimer, { wide: true }) : undefined;
  // В автоматизації клієнт вигаданий, і це має бути видно одразу: рядок стоїть під обкладинкою, а не в кінці.
  const noteOnTop = work.direction === "automation";
  const ending = (
    <>
      <CaseLinks prototypeUrl={work.prototypeUrl} behanceUrl={work.behanceUrl} lang={lang} />
      {!noteOnTop && disclaimer && <p className="text-small text-ink-muted">{disclaimer}</p>}
    </>
  );
  const tocItems = sections.map(({ id, title }) => ({ id, title }));
  const facts = [
    { label: text.case.facts.role, value: work.role },
    { label: text.case.facts.team, value: work.team },
    { label: text.case.facts.platform, value: work.platform.map((platform) => labels.platform[platform]).join(", ") },
    { label: text.case.facts.duration, value: work.duration },
    { label: text.case.facts.status, value: labels.status[work.status] },
  ]
    .filter(({ value }) => value)
    .map(({ label, value }) => ({ label, value: typeset(value) }));

  return (
    <>
      {/* Поле довкола аркуша: 8 на телефоні, 32 на планшеті, 72 з lg. */}
      <MotionMain
        pace="fast"
        className={`flex-1 bg-grid-end px-2 pt-6 pb-12 md:px-gutter-tablet lg:px-gutter lg:pt-10 lg:pb-section ${underHeader ? "under-header" : ""}`}
      >
        <div className={`${pageContainer} relative`}>
          <StarLayer items={stars} />
          <SketchbookSheet className="flex flex-col gap-12 px-4 pt-10 pb-8 text-pretty md:px-8 md:pt-12 md:pb-section-tablet xl:gap-gutter xl:px-gutter xl:pb-gutter">
            <CaseHeader
              section={{ label: text.case.breadcrumbs[work.direction], href: sectionPath[work.direction] }}
              title={typeset(work.title, { title: true })}
              kicker={[labels.type[work.type], work.year].filter(Boolean).join(", ")}
              summary={typeset(work.summary)}
              facts={facts}
              intro={workIntro(work)}
              scene={scene}
              cover={workCover(work)}
              alt={work.coverDesktopAlt}
              note={noteOnTop ? disclaimer : undefined}
              tint={tint}
              lang={lang}
            />

            {/* data-toc-end: де скінчився цей рядок, там плаваюча кнопка вже не «Зміст», а «Нагору». */}
            <div data-toc-end="" className="flex flex-col gap-10 lg:flex-row lg:gap-8 xl:gap-gutter">
              {sections.length > 0 && (
                <div className="lg:w-44 lg:shrink-0">
                  <CaseToc items={tocItems} />
                </div>
              )}
              <div className="flex min-w-0 flex-1 flex-col gap-18 xl:gap-30">
                {intro.length > 0 && (
                  <div className="flex flex-col gap-8">
                    <CaseContent nodes={intro} look={look} />
                  </div>
                )}
                {sections.map((section, index) => (
                  <CaseSection key={section.id} section={section} look={look}>
                    {index === sections.length - 1 && ending}
                  </CaseSection>
                ))}
                {sections.length === 0 && ending}
              </div>
            </div>

            <OtherWork lang={lang} items={others.map((other) => ({ ...workCard(other), details: workDetails(other, tagNames) }))} />
          </SketchbookSheet>
        </div>
      </MotionMain>
      {/* Одразу після <main>: кнопка шукає зміст у ньому, а спиняється над футером. */}
      {tocItems.length > 0 ? <CaseTocButton items={tocItems} /> : <BackToTop />}
    </>
  );
}
