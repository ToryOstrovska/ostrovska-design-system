import arrowIcon from "@/assets/icon-arrow-right.svg";
import pawIcon from "@/assets/icon-paw.svg";
import robotPixel from "@/assets/robot-pixel.svg";
import "@/components/Button/Arrow.css";
import { PageLink } from "@/components/PageLink/PageLink";
import { Icon } from "@/components/SocialLinks/SocialLinks";
import { firstSentence } from "@/lib/typography";
import { getText } from "@/i18n/server";
import { defaultLang, type Lang } from "@/lib/i18n";
import { CarouselIcon } from "./CarouselPaws";
import type { CaseCardData } from "./CaseCover";
import { ProjectCover } from "./ProjectCover";
import { Section, SectionHeading } from "./Section";
import { AutomationLink, WorkLink } from "./WorkLink";

/** Обкладинка в картці: 602 (1440), 394 (1024), 306 (768), 309 (375). */
const sizes = {
  desktop: "(min-width: 1440px) 458px, (min-width: 768px) 32vw, 65vw",
  phone: "(min-width: 1440px) 118px, (min-width: 768px) 8vw, 17vw",
  scene: "(min-width: 1440px) 602px, (min-width: 768px) 42vw, 85vw",
};

/** Рамка «Ігрового автомата», як на /work: картки кейсів і смуга під ними. */
const frame = "rounded-card border border-cabinet-line bg-cabinet";

/** Картка кейсу: посилання одне, на назві; його `::after` — на всю картку. */
function FeaturedCard({ title, summary, href, readCase, ...cover }: CaseCardData & { readCase: string }) {
  return (
    <article className={`group relative flex w-full flex-col gap-4 p-4 transition-fade hover:border-ink-muted active:border-ink ${frame}`}>
      <div className="overflow-hidden rounded-field">
        <ProjectCover {...cover} sizes={sizes} />
      </div>
      <div className="flex flex-1 flex-col gap-3 rounded-field bg-surface p-4 theme-dark:bg-canvas md:px-6">
        <h3 className="flex items-start gap-3 text-lead font-bold">
          <CarouselIcon href={pawIcon.src} viewBox="0 0 20 18" className="mt-1.5 h-4.5 w-5 shrink-0 text-accent" />
          <PageLink
            href={href}
            className="min-w-0 decoration-2 underline-offset-4 wrap-break-word underline-reveal group-hover:decoration-current after:absolute after:inset-0 after:rounded-card focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-accent"
          >
            {title}
          </PageLink>
        </h3>
        <p className="text-body text-pretty">{firstSentence(summary)}</p>
        {/* Підказка для ока: скрінрідер уже чує посилання з назвою. */}
        <p aria-hidden="true" className="mt-auto flex items-center gap-2 text-button">
          {readCase}
          <Icon src={arrowIcon.src} size={20} className="arrow-nudge" />
        </p>
      </div>
    </article>
  );
}

/** Зірочки (docs/layout.md, «Зірочки»): на телефоні — над рядком заголовка й місце під смугою, з `md` — поля. */
const stars = [
  "md:hidden right-1 -top-3 size-1.5 text-decor-star-2",
  "md:hidden left-1 -bottom-7 size-1.5 text-decor-star-4",
  "hidden md:block -left-5 top-1/3 size-1.5 text-decor-star-3 lg:-left-12 lg:size-3",
  "hidden md:block -right-5 top-1/2 size-1.5 text-decor-star-2 lg:-right-11 lg:size-3.75",
  "hidden lg:block -left-9 top-5/6 size-1.5 text-decor-star-4",
  "hidden lg:block -right-9 top-11/12 size-3 text-decor-star-1",
];

export interface FeaturedWorkProps {
  /** Два перші опубліковані дизайн-кейси. */
  cases: CaseCardData[];
  /** Скільки дизайн-кейсів опубліковано разом: більше двох — число стоїть у посиланні «Усі роботи (3)». */
  total?: number;
  /** Чи опубліковано хоч один кейс автоматизації: тоді смуга веде на /automation, а не в Notion. */
  automation?: boolean;
  lang?: Lang;
}

/**
 * Секція «Мої роботи» на головній (docs/homepage.md, `work`): два кейси в рамках «Ігрового автомата», посилання на /work
 * у рядку заголовка і смуга про автоматизацію. 375 — картки одна під одною, з 768 — дві картки поруч, однакової висоти. Кейсів немає — у рамці
 * рядок «Перші кейси вже готуються» (`work.list.empty`), без посилання на /work.
 * Фон дає обгортка в page.tsx, спільна з першим екраном: клітинка йде без стику.
 */
export function FeaturedWork({ cases, total = cases.length, automation = false, lang = defaultLang }: FeaturedWorkProps) {
  const text = getText(lang, "common");
  const allWork = <WorkLink href="/work">{text.work.all(total > cases.length ? total : undefined)}</WorkLink>;

  return (
    <Section id="work" labelledBy="work-title" tone="none" stars={stars} className="flex flex-col gap-6 lg:gap-8">
      <div className="flex items-end justify-between gap-3 md:gap-6">
        <SectionHeading id="work-title">{text.work.title}</SectionHeading>
        {cases.length > 0 && <div data-reveal="text" className="shrink-0">{allWork}</div>}
      </div>
      <div className="flex flex-col gap-4 md:gap-6">
        {cases.length === 0 ? (
          <div data-reveal="card" className={`p-4 ${frame}`}>
            <p className="rounded-field bg-surface px-4 py-6 text-lead text-pretty theme-dark:bg-canvas md:px-6 md:py-8">
              {getText(lang, "work").list.empty}
            </p>
          </div>
        ) : (
          <ul role="list" className="grid auto-rows-fr gap-4 md:grid-cols-2 md:gap-6">
            {cases.map((item) => (
              <li key={item.href} data-reveal="card" className="flex min-w-0">
                <FeaturedCard {...item} readCase={text.readCase} />
              </li>
            ))}
          </ul>
        )}
        <div
          data-reveal="text"
          className={`flex flex-col gap-x-6 px-4 py-3 text-body md:flex-row md:items-center md:justify-between md:px-6 ${frame}`}
        >
          <div className="flex items-center gap-4">
            {/* Піксельний робот, декор: власні кольори, однакові в обох темах. 42×54 – рівно 3 px на піксель. */}
            <svg viewBox="0 0 14 18" className="h-13.5 w-10.5 shrink-0" shapeRendering="crispEdges" aria-hidden="true">
              <use href={`${robotPixel.src}#robot`} />
            </svg>
            {/* text-balance: на телефоні рядки рівні, у другому не лишається саме «і AI.». */}
            <p className="text-balance">{text.automation.note}</p>
          </div>
          <AutomationLink lang={lang} published={automation} />
        </div>
      </div>
    </Section>
  );
}
