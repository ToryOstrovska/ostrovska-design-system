/*
  Рейтинг гри на /play: числа й вигляд відповідей, спільні для сервера й браузера. Опис — docs/layout.md, «Рейтинг».
*/

/** Скільки результатів показує сторінка (і віддає сервер) і скільки їх лишається в базі. */
export const SHOWN = 100;
export const KEPT = 500;

/** Найдовший забіг, який можна записати: стільки живе мітка старту. */
export const MARK_HOURS = 3;

export interface Score {
  nick: string;
  coins: number;
  /** Час забігу, мілісекунди. */
  time: number;
}

export interface Board {
  rows: Score[];
  /** Скільки разів гру запустили. */
  runs: number;
  /** Скільки результатів у рейтингу. */
  results: number;
}

export interface SaveRequest extends Score {
  mark: string;
  /** Такий нік уже є, і людина підтвердила: це вона. */
  confirmed: boolean;
}

/**
 * Відповідь на запис. `low` – не потрапив у 500 найкращих; `invalid` – мітка чи рахунок не пройшли перевірку;
 * `off` – бази немає або вона не відповідає.
 */
export type SaveResult =
  | { status: "saved"; place: number }
  | { status: "low" | "taken" | "empty" | "bad" | "tooMany" | "invalid" | "off" };
