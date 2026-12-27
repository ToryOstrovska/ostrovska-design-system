import Image from "next/image";
import type { ReactNode } from "react";
import { Accordion } from "@/components/Accordion/Accordion";
import { BeforeAfter, type BeforeAfterProps } from "@/components/BeforeAfter/BeforeAfter";
import { DeviceFrame } from "@/components/DeviceFrame/DeviceFrame";
import { VideoPlayer, type VideoPlayerProps } from "@/components/VideoPlayer/VideoPlayer";
import { FullscreenView } from "@/components/FullscreenView/FullscreenView";
import { typeset } from "@/lib/typography";
import { getText } from "@/i18n/server";
import { defaultLang, type Lang } from "@/lib/i18n";

/*
  Вигляд вставних блоків кейсу (поля — keystatic.components.ts, правила — docs/work.md).
  `tint` — клас підкладки: `bg-tint-blue`, `bg-tint-green` або `bg-tint-cream`. Текст на ній — лише `ink`:
  `accent` на блакитній і зеленій не дотягує до 4,5 : 1.
*/

export interface Row {
  label: string;
  text: string;
  /** Лише в «Рішенні»: рядок, який до `md` видно одразу. */
  main?: boolean;
}

/** Ширина колонки з блоками без полів підкладки: мокап пристрою й відео. */
const mediaSizes = "(min-width: 1440px) 836px, (min-width: 1024px) 60vw, 86vw";

/** Картинка без рамки й повзунок — на всю ширину колонки. */
const wideSizes = "(min-width: 1440px) 900px, (min-width: 1024px) 66vw, 92vw";

/** Пари «підпис + текст»: з `md` підпис зліва 220 px, до `md` — один під одним. */
export function CaseRows({ items, lines = true }: { items: Row[]; lines?: boolean }) {
  return (
    <dl className={lines ? "" : "flex flex-col gap-4 md:gap-6"}>
      {items.map(({ label, text }, index) => (
        <div
          key={index}
          className={`flex flex-col gap-1.5 md:flex-row md:items-baseline md:gap-6 ${
            lines ? "border-t border-line py-5 last:pb-0" : ""
          }`}
        >
          <dt className="text-body font-semibold text-balance md:w-55 md:shrink-0">{typeset(label)}</dt>
          <dd className="min-w-0 flex-1 text-body whitespace-pre-line text-ink-muted md:text-lead">{typeset(text, { wide: true })}</dd>
        </div>
      ))}
    </dl>
  );
}

export interface CaseCardsProps {
  items: { title: string; text: string }[];
  bigNumbers?: boolean;
  tint: string;
}

/** 2–3 картки в ряд, до `md` стовпчиком. */
export function CaseCards({ items, bigNumbers, tint }: CaseCardsProps) {
  return (
    <ul role="list" className={`grid gap-3 md:gap-4 ${items.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
      {items.map(({ title, text }, index) => (
        <li key={index} className={`flex flex-col gap-2 rounded-field p-4 text-ink md:p-6 ${tint}`}>
          {title && (
            <p className={`text-balance ${bigNumbers ? "font-display text-heading" : "text-lead font-semibold"}`}>
              {/* Без нерозривних пробілів: у вузькій картці «Чи це про мене?» склеїлося б в один рядок. */}
              {title}
            </p>
          )}
          {text && <p className="text-body text-balance whitespace-pre-line">{typeset(text)}</p>}
        </li>
      ))}
    </ul>
  );
}

/** Рядок, який на телефоні видно одразу: «Що я зробила», «Що обрала». */
const isMainRow = ({ label }: Row) => /^що\s+(я\s+)?(зробила|обрала)/i.test(label.trim());

/** Другий і далі підписи в назві акордеона — з малої літери. Німецькою іменники пишуть з великої, тож там лишаємо, як є. */
const lowerFirst = (text: string, lang: Lang) => (lang === "de" ? text : text.charAt(0).toLocaleLowerCase(lang) + text.slice(1));

export interface CaseDecisionProps {
  number?: number | null;
  title: string;
  rows: Row[];
  /** Картинка, повзунок, акордеон. */
  children?: ReactNode;
  lang?: Lang;
}

/**
 * Рішення. З `md` видно всі рядки. До `md` — головний рядок і картинка, решта рядків в акордеоні
 * з назвою із їхніх підписів («Чому, гіпотеза»). Якщо головного рядка немає, видно перший.
 */
export function CaseDecision({ number, title, rows, children, lang = defaultLang }: CaseDecisionProps) {
  const main = rows.find(({ main }) => main) ?? rows.find(isMainRow) ?? rows[0];
  const rest = rows.filter((row) => row !== main);

  return (
    <div className="flex flex-col gap-6 border-t border-line pt-6">
      <div className="flex flex-col gap-1.5 md:flex-row md:items-baseline md:gap-6">
        {number != null && (
          <p className="text-small font-semibold text-accent md:w-55 md:shrink-0">
            {getText(lang, "work").case.decision(number)}
          </p>
        )}
        <h3 className="min-w-0 flex-1 font-display text-lead text-balance wrap-break-word xl:text-heading-sm">
          {typeset(title)}
        </h3>
      </div>

      {rows.length > 0 && (
        <>
          <div className="hidden md:block">
            <CaseRows items={rows} lines={false} />
          </div>
          <div className="md:hidden">
            <CaseRows items={[main]} lines={false} />
          </div>
        </>
      )}

      {children}

      {rest.length > 0 && (
        <Accordion
          title={rest.map(({ label }, index) => (index === 0 ? label : lowerFirst(label, lang))).join(", ")}
          headingLevel={4}
          className="md:hidden"
        >
          <CaseRows items={rest} lines={false} />
        </Accordion>
      )}
    </div>
  );
}

/** Блок із підписом: спільний для картинки, повзунка, кроків і відео. З `tint` — на підкладці з полями, без нього — на всю ширину. */
function CaseFigure({
  tint,
  caption,
  reveal = true,
  children,
}: {
  tint?: string;
  caption?: string;
  /** Проявляється при гортанні (docs/motion.md, «Поява при гортанні»): картинки, повзунок і відео. */
  reveal?: boolean;
  children: ReactNode;
}) {
  return (
    <figure className="flex flex-col gap-3">
      <div data-reveal={reveal ? "photo" : undefined} className={tint ? `rounded-field border border-line p-3 md:p-8 ${tint}` : "flex flex-col gap-3"}>
        {children}
      </div>
      {caption && <figcaption className="text-small text-ink-muted">{typeset(caption, { wide: true })}</figcaption>}
    </figure>
  );
}

/** Екран телефона без відомого розміру файлу (історії Storybook). */
const phoneScreen = { width: 390, height: 844 };

interface ImageSize {
  width: number;
  height: number;
}

/** Картинка з кнопкою «На весь екран»; там — увесь скрін, без рамки пристрою. */
function Zoomable({ src, alt, width, height, children }: ImageSize & { src: string; alt: string; children: ReactNode }) {
  return (
    <FullscreenView
      openOnClick
      label={alt}
      ratio={width / height}
      content={
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          // Широка картинка на телефоні повернута й довша за ширину екрана; висока вужча за половину висоти екрана.
          sizes={width > height ? "max(100vw, 100vh)" : "60vh"}
          loading="eager"
          className="h-auto w-full"
        />
      }
    >
      {children}
    </FullscreenView>
  );
}

export interface CasePictureProps {
  src: string;
  alt: string;
  caption?: string;
  frame?: "none" | "monitor" | "phone";
  /** Екран телефона поруч із монітором (лише `frame="monitor"`). */
  phone?: string;
  phoneAlt?: string;
  phoneSize?: ImageSize;
  width: number;
  height: number;
  tint: string;
  /** Малювати рамки пристроїв. `false` — ті самі скріни чисті, без рамок і підкладки: кейс з обкладинкою-сценою. */
  frames?: boolean;
}

/** Чистий скрін: на всю ширину колонки; екран телефона (`narrow`) — по центру, не ширший за справжній екран (390 px). */
function CleanScreen({ narrow, ...screen }: ImageSize & { src: string; alt: string; narrow?: boolean }) {
  return (
    <div className={narrow ? "mx-auto w-full max-w-97.5" : undefined}>
      <Zoomable {...screen}>
        <Image
          {...screen}
          alt={screen.alt}
          sizes={narrow ? "(min-width: 768px) 390px, 92vw" : wideSizes}
          className="h-auto w-full rounded-field border border-ink-muted/40"
        />
      </Zoomable>
    </div>
  );
}

/** Картинка: у рамці монітора (можна з телефоном поруч) чи телефона — на підкладці, без рамки пристрою — на всю ширину колонки. */
export function CasePicture({
  src,
  alt,
  caption,
  frame = "none",
  phone,
  phoneAlt = "",
  phoneSize,
  width,
  height,
  tint,
  frames = true,
}: CasePictureProps) {
  const screen = { src, alt, width, height };

  if (!frames || frame === "none") {
    return (
      <CaseFigure caption={caption}>
        <CleanScreen {...screen} narrow={frame === "phone"} />
        {frame === "monitor" && phone && <CleanScreen src={phone} alt={phoneAlt} {...(phoneSize ?? phoneScreen)} narrow />}
      </CaseFigure>
    );
  }

  return (
    <CaseFigure tint={tint} caption={caption}>
      {frame === "monitor" && phone ? (
        // До `md` телефон під монітором, з `md` — поруч.
        <div className="flex flex-col items-center gap-6 md:flex-row md:gap-8">
          <div className="w-full min-w-0 md:flex-1">
            <Zoomable {...screen}>
              <DeviceFrame device="monitor" src={src} alt={alt} sizes="(min-width: 768px) 540px, 86vw" />
            </Zoomable>
          </div>
          <div className="w-50 shrink-0 md:w-1/4">
            <Zoomable src={phone} alt={phoneAlt} {...(phoneSize ?? phoneScreen)}>
              <DeviceFrame device="phone" src={phone} alt={phoneAlt} sizes="220px" />
            </Zoomable>
          </div>
        </div>
      ) : (
        <div className={`mx-auto ${frame === "phone" ? "max-w-50 md:max-w-65" : "max-w-184"}`}>
          <Zoomable {...screen}>
            <DeviceFrame
              device={frame}
              src={src}
              alt={alt}
              sizes={frame === "phone" ? "(min-width: 768px) 260px, 200px" : mediaSizes}
            />
          </Zoomable>
        </div>
      )}
    </CaseFigure>
  );
}

export interface CaseBeforeAfterProps extends Omit<BeforeAfterProps, "sizes"> {
  caption?: string;
}

/** Повзунок «було → стало» на всю ширину колонки. */
export function CaseBeforeAfter({ caption, ...props }: CaseBeforeAfterProps) {
  return (
    <CaseFigure caption={caption}>
      <BeforeAfter {...props} sizes={wideSizes} />
    </CaseFigure>
  );
}

export interface CaseVideoProps extends Omit<VideoPlayerProps, "sizes"> {
  caption?: string;
  tint: string;
}

/** Відео на підкладці. */
export function CaseVideo({ caption, tint, ...props }: CaseVideoProps) {
  return (
    <CaseFigure tint={tint} caption={caption}>
      <VideoPlayer {...props} sizes={mediaSizes} />
    </CaseFigure>
  );
}

export interface CaseContrastProps {
  sample: string;
  background: string;
  before: string;
  beforeLabel: string;
  after: string;
  afterLabel: string;
}

/**
 * Контраст «було і стало»: той самий текст двома кольорами. Кольори — з макета кейсу (дані, не токени),
 * тож тло однакове в обох темах, а підписи на ньому — `ink` світлої. «Було» навмисно не проходить AA.
 */
export function CaseContrast({ sample, background, before, beforeLabel, after, afterLabel }: CaseContrastProps) {
  return (
    <ul role="list" data-theme="light" className="grid gap-3 md:grid-cols-2 md:gap-4">
      {[
        { color: before, label: beforeLabel },
        { color: after, label: afterLabel },
      ].map(({ color, label }) => (
        <li key={label} className="flex flex-col gap-3 rounded-field p-6 font-semibold" style={{ backgroundColor: background }}>
          <p className="text-lead" style={{ color }}>
            {sample}
          </p>
          <p className="text-body text-ink">{label}</p>
        </li>
      ))}
    </ul>
  );
}

export interface CaseStepsProps {
  pathName: string;
  items: { step: string; text: string; main?: boolean }[];
  caption?: string;
  tint: string;
  lang?: Lang;
}

/** Шлях користувача: номери в колах, до `md` стовпчиком, з `md` 3 в ряд, з `xl` 5. */
export function CaseSteps({ pathName, items, caption, tint, lang = defaultLang }: CaseStepsProps) {
  return (
    <CaseFigure tint={tint} caption={caption} reveal={false}>
      <div className="flex flex-col gap-4 rounded-field bg-surface p-4 text-ink md:gap-6 md:p-6">
        <h3 className="text-lead font-semibold text-balance">{typeset(pathName)}</h3>
        <ol role="list" className="grid gap-4 md:grid-cols-3 md:gap-y-6 xl:grid-cols-5">
          {items.map(({ step, text, main }, index) => (
            <li key={index} className="flex gap-3 md:flex-col">
              <span
                className={`flex size-9 shrink-0 items-center justify-center rounded-control text-body font-semibold ${
                  main ? "bg-ink text-canvas" : tint
                }`}
              >
                {index + 1}
              </span>
              <div className="flex min-w-0 flex-col gap-1">
                <p className="text-body font-semibold wrap-break-word">
                  {typeset(step)}
                  {main && <span className="sr-only">{getText(lang, "work").case.mainStep}</span>}
                </p>
                {text && <p className="text-small text-balance whitespace-pre-line text-ink-muted">{typeset(text)}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </CaseFigure>
  );
}
