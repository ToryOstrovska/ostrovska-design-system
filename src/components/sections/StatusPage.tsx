import type { ReactNode } from "react";
import Image, { type StaticImageData } from "next/image";
import { Navigation } from "@/components/Navigation/Navigation";
import { Footer } from "./Footer";
import { pageGutters, sectionSpacing } from "./layout";
import { SpeechBubble } from "./SpeechBubble";
import { StarLayer } from "./StarLayer";

/**
 * Піксельні зірки (макет 368:127944 і 368:128063), як у hero: `line` і `accent` з `opacity-50`.
 * Відлік від країв екрана, щоб не заходили під блок 520 по центру. На 375 зірок немає, як на головній.
 */
const stars = [
  // 768 і 1024
  "hidden md:block xl:hidden left-24 top-45 size-3 text-line",
  "hidden md:block xl:hidden left-16 top-28 size-3.75 text-accent opacity-50",
  "hidden md:block xl:hidden right-30 top-12 size-1.5 text-line",
  "hidden md:block xl:hidden right-24 top-45 size-3 text-accent opacity-50",
  "hidden md:block xl:hidden right-12 top-92 size-1.5 text-line",
  "hidden md:block xl:hidden right-9 top-100 size-1.5 text-accent opacity-50",
  // 1440
  "hidden xl:block left-45 top-21 size-1.5 text-line",
  "hidden xl:block left-3 top-34 size-3 text-line",
  "hidden xl:block left-64 top-35 size-1.5 text-line",
  "hidden xl:block left-25 top-83 size-3.75 text-accent opacity-50",
  "hidden xl:block left-57 top-99 size-3 text-accent opacity-50",
  "hidden xl:block left-43 top-110 size-1.5 text-accent opacity-50",
  "hidden xl:block left-18 top-132 size-3 text-line",
  "hidden xl:block right-85 top-16 size-3 text-line",
  "hidden xl:block right-23 top-46 size-1.5 text-accent opacity-50",
  "hidden xl:block right-14 top-65 size-3 text-line",
  "hidden xl:block right-40 top-82 size-3 text-line",
  "hidden xl:block right-79 top-88 size-1.5 text-line",
  "hidden xl:block right-27 top-123 size-3 text-line",
];

export interface StatusPageProps {
  /** Стікер Тоші, статичний імпорт з `src/assets/` (440×440, прозорий фон). */
  sticker: StaticImageData;
  /** Опис стікера для скрінрідера. */
  stickerAlt: string;
  /** Текст бульбашки біля стікера; `\n` — новий рядок. */
  bubble: string;
  /** Великий заголовок, `h1`: «404», «Скоро». */
  title: string;
  /** Пояснення під заголовком. */
  text: string;
  /** Одна або дві кнопки `Button`. Займають усю ширину блоку: до `md` одна під одною, з `md` — порівну в ряд. */
  actions: ReactNode;
  /** Бульбашка гри у футері. На /play — `false`. */
  showGame?: boolean;
}

/**
 * Службова сторінка цілком: шапка, стікер з бульбашкою, заголовок, текст, кнопки, футер.
 * Використовують 404 (`app/not-found.tsx`) і /play (`app/play/page.tsx`). Макет: секції «09» і «10».
 * Крапки йдуть і під верхом футера; на високому екрані футер притиснутий до низу.
 */
export function StatusPage({ sticker, stickerAlt, bubble, title, text, actions, showGame = true }: StatusPageProps) {
  return (
    <div className="flex min-h-dvh flex-col">
      <Navigation onHome={false} />
      <div className="relative flex flex-1 flex-col bg-dots">
        <StarLayer items={stars} className="overflow-hidden" />
        <main className={`relative flex-1 ${pageGutters} ${sectionSpacing}`}>
          <div className="mx-auto flex w-full max-w-status flex-col items-center gap-6 text-center">
            <div className="flex max-w-full items-start gap-1 md:gap-2">
              {/* 130 (375) → 220 (з md). На екранах, вужчих за 375, стискається стікер, а не бульбашка. */}
              <div className="relative aspect-square w-32.5 min-w-0 shrink md:w-55">
                <Image src={sticker} alt={stickerAlt} fill sizes="(min-width: 768px) 220px, 130px" preload className="object-contain" />
              </div>
              <SpeechBubble className="shrink-0">{bubble}</SpeechBubble>
            </div>
            <h1 className="font-display text-status-sm text-ink md:text-status">{title}</h1>
            <p className="text-lead text-pretty text-ink-muted">{text}</p>
            <div className="grid w-full gap-3 md:auto-cols-fr md:grid-flow-col">{actions}</div>
          </div>
        </main>
        <div className="relative">
          <Footer showGame={showGame} />
        </div>
      </div>
    </div>
  );
}
