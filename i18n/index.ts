import type { Lang } from "../lib/i18n";
import { de } from "./de";
import { en } from "./en";
import type { Translation } from "./types";
import { uk } from "./uk";

/** Словники всіх мов. Лише для сервера: у браузер кожна сторінка бере одну мову (`i18n/<мова>/provider.tsx`). */
export const dictionaries: Record<Lang, Translation> = { uk, de, en };
