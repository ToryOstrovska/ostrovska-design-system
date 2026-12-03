/*
  Токени розкладки сторінки (app/globals.css, блок «Розкладка сторінки»).
  Лише для сторінок і їхніх секцій, не для компонентів системи в components/.
  375 — без префікса, md: — 768, lg: — 1024 і 1440.
*/

/** Бічні поля сторінки: 16 / 32 / 72. */
export const pageGutters = "px-gutter-mobile md:px-gutter-tablet lg:px-gutter";

/** Ширина контенту: до 1296 px, по центру. */
export const pageContainer = "mx-auto w-full max-w-page";

/** Відступ секції зверху і знизу: 48 / 64 / 80. */
export const sectionSpacing = "py-section-mobile md:py-section-tablet lg:py-section";

/** Заголовок секції. */
export const sectionHeading = "font-display text-heading text-ink";
