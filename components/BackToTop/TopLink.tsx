"use client";

import arrowUp from "@/assets/icon-arrow-up.svg";
import { useText } from "@/i18n/client";

/** Браузер прокручує до `#top`, але фокус лишає внизу: переносимо його в шапку, щоб Tab пішов з початку сторінки. */
export function focusPageTop() {
  document.getElementById("nav")?.focus({ preventScroll: true });
}

/** Вигляд плаваючих кнопок: 48 px заввишки, як `Button` розміру `md`. Ширину додає сама кнопка. */
export const floatingButtonClass =
  "flex h-12 cursor-pointer items-center justify-center gap-2 rounded-control border-2 border-ink-muted text-button text-ink transition-press hover:border-ink hover:bg-ink/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/**
 * Плаваюче посилання на початок сторінки. Звичайний якір `#top`: плавність дає лише `globals.css`,
 * фокус переходить у шапку. `labelled` — до `lg` з видимим підписом (кейс), інакше кругла стрілка.
 */
export function TopLink({ labelled = false }: { labelled?: boolean }) {
  const text = useText("common");
  return (
    <a href="#top" onClick={focusPageTop} className={`${floatingButtonClass} ${labelled ? "px-6 lg:w-12 lg:px-0" : "w-12"}`}>
      <svg viewBox="0 0 20 20" aria-hidden="true" className="size-5">
        <use href={`${arrowUp.src}#icon`} />
      </svg>
      <span className={labelled ? "lg:sr-only" : "sr-only"}>{text.toTop}</span>
    </a>
  );
}
