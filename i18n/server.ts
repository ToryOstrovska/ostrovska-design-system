import { notFound } from "next/navigation";
import type { Lang } from "../lib/i18n";
import { dictionaries } from ".";
import type { Texts, TextSection } from "./types";

/** Розділ словника для серверного компонента. Перекладу немає — немає й сторінки: 404. У клієнтському — `useText` (i18n/client.tsx). */
export function getText<Section extends TextSection>(lang: Lang, section: Section): Texts[Section] {
  const text = dictionaries[lang][section];
  if (!text) notFound();
  return text as Texts[Section];
}
