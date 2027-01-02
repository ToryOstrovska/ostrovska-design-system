"use client";

import { Button } from "@/components/Button/Button";
import { useText } from "@/i18n/client";
import { PolaroidCard } from "@/components/PolaroidCard/PolaroidCard";
import foxSticker from "@/src/assets/fox-sticker-hi.png";
import heroPhoto from "@/src/assets/hero.jpg";
import { NoWrap } from "./NoWrap";
import { Section } from "./Section";
import { SpeechBubble } from "./SpeechBubble";
import { StarLayer } from "./StarLayer";

/**
 * Декоративні піксельні зірки першого екрана (макет, шар «Фон · піксельні зірки»).
 * Розміри S 6 / M 12 / L 15 px, кольори — `decor-star-1`…`4`.
 * 375 — три маленькі: у кутку над підписом і обабіч поляроїда (`phoneStars`); 768 — довкола поляроїда (відлік від низу секції, шар на всю секцію);
 * 1024 — на полях (`gutterStars`) і праворуч від поляроїда (`besidePolaroidStars`).
 * 1440 — координати макета, але відлік не від секції, а від вмісту: ліва й праві — від країв
 * контейнера (`containerStars`), дві в проміжку між текстом і поляроїдом — від лівого краю
 * колонки поляроїда (`gapStars`). Так на ширших екранах вони не наїжджають на текст і картку.
 */
const stars = [
  // 768
  "hidden md:block lg:hidden left-1/5 bottom-97 size-1.5 text-decor-star-4",
  "hidden md:block lg:hidden left-3/20 bottom-38 size-3 text-decor-star-3",
  "hidden md:block lg:hidden left-9/11 bottom-60 size-3.75 text-decor-star-2",
  "hidden md:block lg:hidden left-11/12 bottom-26 size-3 text-decor-star-1",
];

/** 375: від країв контейнера. */
const phoneStars = [
  "right-1 -top-7 size-1.5 text-decor-star-2",
  "left-1 bottom-52 size-1.5 text-decor-star-3",
  "right-1 bottom-16 size-1.5 text-decor-star-4",
];

/** 1024: ліве поле, від краю контейнера. */
const gutterStars = ["-left-11 top-24 size-3 text-decor-star-3"];

/** 1024: порожнє місце праворуч від поляроїда й праве поле, від правого краю колонки поляроїда. */
const besidePolaroidStars = [
  "right-6 bottom-28 size-3.75 text-decor-star-2",
  "right-14 bottom-6 size-1.5 text-decor-star-4",
  "-right-10 top-1/2 size-3 text-decor-star-1",
];

/** 1440: від країв контейнера (макет x 108; 1348, 1336, 1364 → від правого краю 1296). */
const containerStars = [
  "left-9 top-23 size-1.5 text-decor-star-1",
  "right-2 top-41 size-3 text-decor-star-4",
  "right-6.5 top-59 size-1.5 text-decor-star-3",
  "right-0 top-75 size-1.5 text-decor-star-2",
];

/** 1440: у проміжку 96 між текстом і поляроїдом, від лівого краю колонки (макет x 808 і 804). */
const gapStars = ["-left-11 top-6 size-1.5 text-decor-star-1", "-left-12 top-60 size-3 text-decor-star-3"];

function Stars() {
  return <StarLayer items={stars} className="overflow-hidden" />;
}

/**
 * Перший екран головної: підпис, позиціонування, лід, дві кнопки
 * і картка-поляроїд з фото та бульбашкою «Привіт».
 *
 * Поляроїд — компонент системи `PolaroidCard` (стікер-лисичка ↔ фото, міняється сам); бульбашка — частина
 * цієї секції, зібрана з токенів, і стоїть над карткою. Фон — клітинка, її дає обгортка в page.tsx, спільна з «Моїми роботами».
 *
 * До lg — текст по центру, поляроїд під ним. З lg — як у макеті (353:76804, 355:135673):
 * 1024 — текст від краю контейнера на всю вільну ширину, проміжок 48 (section-mobile),
 * колонка поляроїда 320 (у макеті 333); 1440 — відступ тексту 64 (у макеті 65), текст 620,
 * проміжок 96, колонка поляроїда 448 (у макеті 450), тож картка стоїть на x≈780.
 * З lg низ кнопок і найнижчий кутик нахиленого поляроїда — на одній лінії (docs/homepage.md, `hero`).
 */
export function Hero() {
  const text = useText("home").hero;
  const { cv } = useText("common");
  return (
    <Section
      id="hero"
      labelledBy="hero-title"
      tone="none"
      decor={<Stars />}
      className="flex flex-col items-center gap-8 lg:flex-row lg:items-end lg:gap-section-mobile xl:gap-24 xl:pl-16"
    >
      <StarLayer items={phoneStars} className="md:hidden" />
      <StarLayer items={gutterStars} className="hidden lg:block xl:hidden" />
      <StarLayer items={containerStars} className="hidden xl:block" />

      {/* Текст */}
      <div className="flex w-full min-w-0 flex-col items-center gap-6 text-center lg:w-auto lg:flex-1 lg:items-start lg:text-left xl:w-155 xl:flex-initial">
        <p data-enter="title" className="text-small font-medium uppercase text-accent">
          <NoWrap>{text.kicker}</NoWrap>
        </p>
        {/* До md — text-heading-sm (26, як у макеті 375): так «e-commerce-команд» уміщається в рядок.
            «e-commerce-» не рветься: звичайні дефіси у whitespace-nowrap (U+2011 у шрифтах сайту немає);
            місце переносу перед «команд» дає wbr, сам браузер після nowrap його не ставить.
            inline-block (лише до md) переносить слово цілим, а коли воно ширше за екран (320),
            воно рветься на wbr, без горизонтальної прокрутки.
            З md рядок знову може переноситись: у вужчих колонках 1024 і 1280 він ширший за текст. */}
        <h1 id="hero-title" data-enter="title" className="font-display text-heading-sm text-ink md:text-display">
          {text.title.before}
          <span className="inline-block md:inline">
            <span className="whitespace-nowrap">{text.title.nowrap}</span>
            <wbr />
            {text.title.after}
          </span>
        </h1>
        <div data-enter="text" className="flex w-full flex-col items-center gap-6 lg:items-start">
          <p className="text-lead text-balance text-ink-muted">{text.lead}</p>

          {/* 375 — кнопки одна під одною на всю ширину; з md — у рядок. */}
          <div className="flex w-full flex-col gap-3 pt-4 md:w-auto md:flex-row md:flex-wrap md:justify-center lg:justify-start">
            <Button size="lg" href="#contact" className="w-full md:w-auto">
              {text.discuss}
            </Button>
            {/* Ghost-кнопка: другорядна дія для рекрутера. з download Button рендерить звичайний <a> без prefetch (не next/link). */}
            <Button size="lg" variant="secondary" href={cv} download className="w-full md:w-auto">
              {text.cv}
            </Button>
          </div>
        </div>
      </div>

      {/* Поляроїд з бульбашкою: бульбашка — у тій самій колонці, тож рухається разом із ним.
          З lg колонка має ширину рамки з макету: 320 (1024; у макеті 333 — вужче на 13, щоб заголовок
          лишався в 4 рядки і зі смугою прокрутки Windows) і 448 (1440, у макеті 450). */}
      <div className="relative flex shrink-0 flex-col items-start lg:w-80 xl:w-112">
        <StarLayer items={besidePolaroidStars} className="hidden lg:block xl:hidden" />
        <StarLayer items={gapStars} className="hidden xl:block" />
        {/* Бульбашка праворуч над фото; до lg лишається в межах поляроїда (на 375 не виходить
            за край екрана). З lg — від лівого краю колонки, як у макеті: 112 (1024), 152 (1440).
            Перекриває верх картки, але кліків не ловить (pointer-events-none у SpeechBubble). */}
        <div
          data-enter="photo"
          className="pointer-events-none relative z-10 mr-6 ml-auto md:mr-3 lg:mr-0 lg:ml-28 xl:ml-38"
        >
          <SpeechBubble bodyClassName="lg:px-3 lg:py-2 lg:text-lead lg:font-bold xl:px-4 xl:py-3 xl:text-hand">
            {text.bubble}
          </SpeechBubble>
        </div>

        {/* Картка-поляроїд (стікер ↔ фото), компонент системи: починає з лисички й сама перевертається кожні 5 с. Без тіні: тінь у макеті має колір
            поза токенами. Ширина: 256 (375) → 268 (768) → 200 (1024) → 268 (1440), відступ зліва
            в колонці 20 (1024) і 48 (1440). Відступ знизу 7 (1024) і 9 (1440) — на стільки нахилений кутик
            виходить нижче за рамку: з ним найнижча точка картки стоїть рівно на лінії низу кнопок.
            Без data-enter: найбільший елемент першого екрана видно одразу (docs/motion.md, «Перший екран»). */}
        <div className="-mt-8 w-64 md:w-67 lg:mb-1.75 lg:ml-5 lg:w-50 xl:mb-2.25 xl:ml-12 xl:w-67">
          <PolaroidCard
            photo={heroPhoto}
            photoAlt={text.photoAlt}
            caption={text.photoCaption}
            sticker={foxSticker}
            stickerAlt={text.stickerAlt}
            backCaption={text.stickerCaption}
            defaultFlipped
            autoFlipMs={5000}
            // Ширина картинки = ширина картки мінус поля й рамка: 222 / 234 / 174 / 234 px.
            sizes="(min-width: 1280px) 234px, (min-width: 1024px) 174px, (min-width: 768px) 234px, 222px"
            preload
          />
        </div>
      </div>
    </Section>
  );
}
