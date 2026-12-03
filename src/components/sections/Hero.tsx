"use client";

import { Button } from "@/components/Button/Button";
import { PolaroidCard } from "@/components/PolaroidCard/PolaroidCard";
import bubbleTail from "@/assets/bubble-tail.svg";
import starPixel from "@/assets/star-pixel.svg";
import foxSticker from "@/src/assets/fox-sticker-hi.png";
import heroPhoto from "@/src/assets/hero.jpg";
import { Section } from "./Section";

/**
 * Декоративні піксельні зірки першого екрана (макет, шар «Фон · піксельні зірки»).
 * Розміри S 6 / M 12 / L 15 px. Кольори зірок у макеті поза токенами, тому тут —
 * `line` (світлі) і `accent` з `opacity-50` (помаранчеві; прозорість шару є і в макеті).
 * 375 і 1024 — без зірок; 768 — довкола поляроїда (відлік від низу секції, шар на всю секцію).
 * 1440 — координати макета, але відлік не від секції, а від вмісту: ліва й праві — від країв
 * контейнера (`containerStars`), дві в проміжку між текстом і поляроїдом — від лівого краю
 * колонки поляроїда (`gapStars`). Так на ширших екранах вони не наїжджають на текст і картку.
 */
const stars = [
  // 768
  "hidden md:block lg:hidden left-1/5 bottom-97 size-1.5 text-line",
  "hidden md:block lg:hidden left-11/12 bottom-106 size-1.5 text-accent opacity-50",
  "hidden md:block lg:hidden left-2 bottom-68 size-3 text-line",
  "hidden md:block lg:hidden left-12/13 bottom-60 size-3.75 text-accent opacity-50",
  "hidden md:block lg:hidden left-3/20 bottom-38 size-1.5 text-line",
  "hidden md:block lg:hidden left-9/11 bottom-23 size-1.5 text-accent opacity-50",
  "hidden md:block lg:hidden right-2 bottom-26 size-1.5 text-line",
];

/** 1440: від країв контейнера (макет x 108; 1348, 1336, 1364 → від правого краю 1296). */
const containerStars = [
  "left-9 top-23 size-1.5 text-line",
  "right-2 top-41 size-3 text-accent opacity-50",
  "right-6.5 top-59 size-1.5 text-line",
  "right-0 top-75 size-1.5 text-accent opacity-50",
];

/** 1440: у проміжку 96 між текстом і поляроїдом, від лівого краю колонки (макет x 808 і 804). */
const gapStars = ["-left-11 top-6 size-1.5 text-line", "-left-12 top-60 size-3 text-line"];

function StarLayer({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${className}`}>
      {items.map((item) => (
        <svg key={item} viewBox="0 0 3 3" className={`absolute fill-current ${item}`}>
          <use href={`${starPixel.src}#star`} />
        </svg>
      ))}
    </div>
  );
}

function Stars() {
  return <StarLayer items={stars} className="overflow-hidden" />;
}

/**
 * Перший екран головної: підпис, позиціонування, лід, дві кнопки
 * і картка-поляроїд з фото та бульбашкою «Привіт».
 *
 * Поляроїд — компонент системи `PolaroidCard` (фото ↔ стікер-лисичка); бульбашка — частина
 * цієї секції, зібрана з токенів, і стоїть над карткою. Фон — `dots` (крапки на всю ширину).
 *
 * До lg — текст по центру, поляроїд під ним. З lg — як у макеті (353:76804, 355:135673):
 * 1024 — текст від краю контейнера на всю вільну ширину, проміжок 48 (section-mobile),
 * колонка поляроїда 320 (у макеті 333); 1440 — відступ тексту 64 (у макеті 65), текст 620,
 * проміжок 96, колонка поляроїда 448 (у макеті 450), тож картка стоїть на x≈780.
 */
export function Hero() {
  return (
    <Section
      id="hero"
      labelledBy="hero-title"
      tone="dots"
      decor={<Stars />}
      className="flex flex-col items-center gap-8 lg:flex-row lg:gap-section-mobile xl:gap-24 xl:pl-16"
    >
      <StarLayer items={containerStars} className="hidden xl:block" />

      {/* Текст */}
      <div className="flex w-full min-w-0 flex-col items-center gap-6 text-center lg:w-auto lg:flex-1 lg:items-start lg:text-left xl:w-155 xl:flex-initial">
        <p className="text-small font-medium uppercase text-accent">UX/UI дизайнерка · Німеччина</p>
        {/* До md — text-heading-sm (26, як у макеті 375): так «e‑commerce-команд» уміщається в рядок.
            Дефіс у «e‑commerce» нерозривний (U+2011); nowrap (лише до md) не дає перенести «команд».
            З md рядок знову може переноситись: у вужчих колонках 1024 і 1280 він ширший за текст. */}
        <h1 id="hero-title" className="font-display text-heading-sm text-ink md:text-display">
          Проєктую сайти й застосунки для <span className="whitespace-nowrap md:whitespace-normal">e‑commerce-команд</span>
        </h1>
        <p className="text-lead text-ink-muted">Щоб покупець не кинув кошик на півдорозі.</p>

        {/* 375 — кнопки одна під одною на всю ширину; з md — у рядок. */}
        <div className="flex w-full flex-col gap-3 pt-4 md:w-auto md:flex-row md:flex-wrap md:justify-center lg:justify-start">
          <Button size="lg" href="#contact" className="w-full md:w-auto">
            Обговорити проєкт
          </Button>
          {/* Ghost-кнопка: другорядна дія для рекрутера. download — щоб next/link не відкривав PDF як сторінку. */}
          <Button size="lg" variant="secondary" href="/Viktoriia-Ostrovska-CV.pdf" download className="w-full md:w-auto">
            Завантажити CV
          </Button>
        </div>
      </div>

      {/* Поляроїд з бульбашкою: бульбашка — у тій самій колонці, тож рухається разом із ним.
          З lg колонка має ширину рамки з макету: 320 (1024; у макеті 333 — вужче на 13, щоб заголовок
          лишався в 4 рядки і зі смугою прокрутки Windows) і 448 (1440, у макеті 450). */}
      <div className="relative flex shrink-0 flex-col items-start lg:w-80 xl:w-112">
        <StarLayer items={gapStars} className="hidden xl:block" />
        {/* Бульбашка праворуч над фото; до lg лишається в межах поляроїда (на 375 не виходить
            за край екрана). З lg — від лівого краю колонки, як у макеті: 112 (1024), 152 (1440).
            Завжди світла, як поляроїд і як у макеті: data-theme="light" — світлий острівець із globals.css. */}
        <div data-theme="light" className="relative z-10 mr-6 ml-auto flex flex-col items-start md:mr-3 lg:mr-0 lg:ml-28 xl:ml-38">
          <p className="rounded-card border-2 border-ink bg-surface px-4 py-3 font-hand text-hand whitespace-pre-line text-ink lg:px-3 lg:py-2 lg:text-lead lg:font-bold xl:px-4 xl:py-3 xl:text-hand">
            {"Привіт! Я Вікторія,\nрада, що ви тут"}
          </p>
          {/* viewBox починається з y=10, а overflow="visible" дає смужці y 8–10 намалюватись
              над SVG, поверх нижньої межі бульбашки: перекриття без відʼємного відступу. */}
          <svg
            viewBox="0 10 60 24"
            width="60"
            height="24"
            overflow="visible"
            aria-hidden="true"
            className="block fill-surface text-ink"
          >
            <use href={`${bubbleTail.src}#tail`} />
          </svg>
        </div>

        {/* Картка-поляроїд (фото ↔ стікер), компонент системи. Без тіні: тінь у макеті має колір
            поза токенами. Ширина: 256 (375) → 268 (768) → 200 (1024) → 268 (1440), відступ зліва
            в колонці 20 (1024) і 48 (1440). */}
        <PolaroidCard
          photo={heroPhoto}
          photoAlt="Вікторія Островська"
          caption="це я :)"
          sticker={foxSticker}
          stickerAlt="Лисичка — мій маскот, малюнок Тоші"
          // Ширина картинки = ширина картки мінус поля й рамка: 222 / 234 / 174 / 234 px.
          sizes="(min-width: 1280px) 234px, (min-width: 1024px) 174px, (min-width: 768px) 234px, 222px"
          preload
          className="-mt-8 w-64 md:w-67 lg:ml-5 lg:w-50 xl:ml-12 xl:w-67"
        />
      </div>
    </Section>
  );
}
