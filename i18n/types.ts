import type { uk } from "./uk";

/** Склад словника: розділ — файл на сторінку. Українська повна завжди. */
export type Texts = typeof uk;
export type TextSection = keyof Texts;

/**
 * Словник іншої мови. `null` — розділ ще не перекладено: сторінки цією мовою немає (404, sitemap, hreflang, перемикач).
 * Перекладений розділ має всі рядки: бракує хоч одного — TypeScript зупиняє збірку.
 */
export type Translation = { [Section in TextSection]: Texts[Section] | null };
