"use client";

import Image from "next/image";
import { Button } from "@/components/Button/Button";
import bubbleTail from "@/assets/bubble-tail.svg";
import chevronDown from "@/assets/icon-chevron-down.svg";
import starPixel from "@/assets/star-pixel.svg";
import heroPhoto from "@/src/assets/hero.jpg";
import { Section } from "./Section";

/**
 * Декоративні піксельні зірки першого екрана (макет, шар «Фон · піксельні зірки»).
 * Розміри S 6 / M 12 / L 15 px. Кольори зірок у макеті поза токенами, тому тут —
 * `line` (світлі) і `accent` з `opacity-50` (помаранчеві; прозорість шару є і в макеті).
 * 375 і 1024 — без зірок; 768 — довкола поляроїда (відлік від низу секції);
 * 1440 — як у макеті (відлік від верху), дві середні — у проміжку між текстом і поляроїдом.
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
  // 1440
  "hidden xl:block left-3/40 top-43 size-1.5 text-line",
  "hidden xl:block left-8/13 top-26 size-1.5 text-line",
  "hidden xl:block left-15/16 top-61 size-3 text-accent opacity-50",
  "hidden xl:block left-8/13 top-80 size-3 text-line",
  "hidden xl:block left-13/14 top-79 size-1.5 text-line",
  "hidden xl:block left-18/19 top-95 size-1.5 text-accent opacity-50",
];

function Stars() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {stars.map((className) => (
        <svg key={className} viewBox="0 0 3 3" className={`absolute fill-current ${className}`}>
          <use href={`${starPixel.src}#star`} />
        </svg>
      ))}
    </div>
  );
}

/**
 * Перший екран головної: підпис, позиціонування, лід, дві кнопки
 * і картка-поляроїд з фото та бульбашкою «Привіт».
 *
 * Поляроїд і бульбашка — частини цієї секції, не компоненти дизайн-системи:
 * зібрані лише з токенів. Перевертання поляроїда (фото ↔ маскот) — пізніше.
 *
 * До lg — текст по центру, поляроїд під ним; з lg — текст ліворуч, поляроїд праворуч
 * (на 1024 зменшений, з xl — повний розмір).
 */
export function Hero() {
  return (
    <Section
      id="hero"
      labelledBy="hero-title"
      decor={<Stars />}
      className="flex flex-col items-center gap-8 lg:flex-row lg:justify-center lg:gap-section"
    >
      {/* Текст */}
      <div className="flex w-full min-w-0 flex-col items-center gap-6 text-center lg:max-w-155 lg:items-start lg:text-left">
        <p className="text-small font-medium uppercase text-accent">UX/UI дизайнерка · Німеччина</p>
        {/* До md — text-heading: «e‑commerce-» у text-display (382 px) ширше за екран 375 px. */}
        <h1 id="hero-title" className="font-display text-heading text-ink md:text-display">
          Проєктую сайти й застосунки для e‑commerce-команд
        </h1>
        <p className="text-lead text-ink-muted">Щоб покупець не кинув кошик на півдорозі.</p>

        {/* 375 — кнопки одна під одною на всю ширину; з md — у рядок. */}
        <div className="flex w-full flex-col gap-3 pt-4 md:w-auto md:flex-row md:flex-wrap md:justify-center lg:justify-start">
          <Button size="lg" href="#contact" className="w-full md:w-auto">
            Обговорити проєкт
            <svg viewBox="0 0 18 18" width="16" height="16" aria-hidden="true" className="size-4 shrink-0">
              <use href={`${chevronDown.src}#icon`} />
            </svg>
          </Button>
          {/* Ghost-кнопка: другорядна дія для рекрутера. download — щоб next/link не відкривав PDF як сторінку. */}
          <Button size="lg" variant="secondary" href="/Viktoriia-Ostrovska-CV.pdf" download className="w-full md:w-auto">
            Завантажити CV
          </Button>
        </div>
      </div>

      {/* Поляроїд з бульбашкою: бульбашка — у тій самій колонці, тож рухається разом із ним. */}
      <div className="flex shrink-0 flex-col items-start">
        {/* Бульбашка праворуч над фото; до lg лишається в межах поляроїда (на 375 не виходить
            за край екрана), з lg трохи виходить за нього, як у макеті. */}
        <div className="relative z-10 mr-6 ml-auto flex flex-col items-start md:mr-3 lg:-mr-6 xl:-mr-8">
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

        {/* Поляроїд: прямі кути, без тіні (тінь у макеті має колір поза токенами).
            Ширина: 248 (375) → 268 (768) → 216 (1024) → 268 (1440). */}
        <figure className="-mt-8 flex w-62 rotate-4 flex-col gap-3 border border-line bg-surface p-4 md:w-67 lg:w-54 lg:gap-2 lg:p-3 xl:w-67 xl:gap-3 xl:p-4">
          <div className="relative aspect-portrait w-full overflow-hidden bg-canvas">
            <Image
              src={heroPhoto}
              alt="Вікторія Островська"
              fill
              // Ширина фото = ширина поляроїда мінус поля: 216 / 236 / 192 / 236 px.
              sizes="(min-width: 1280px) 236px, (min-width: 1024px) 192px, (min-width: 768px) 236px, 216px"
              // Перший екран: у Next 16 `priority` замінено на `preload`.
              preload
              placeholder="blur"
              className="object-cover"
            />
          </div>
          <figcaption className="font-hand text-hand text-ink">це я :)</figcaption>
        </figure>
      </div>
    </Section>
  );
}
