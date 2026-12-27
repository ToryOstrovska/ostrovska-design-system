import { createReader } from "@keystatic/core/reader";
import type { ReviewCardData } from "@/src/components/sections/ReviewCard";
import keystaticConfig from "../keystatic.config";
import { getText } from "../i18n/server";
import type { Texts } from "../i18n/types";
import type { Lang } from "./i18n";
import { typeset } from "./typography";
import { workCacheLife } from "./work-pages";

const reader = createReader(process.cwd(), keystaticConfig);

type ReviewEntry = Awaited<ReturnType<typeof reader.collections.reviews.all>>[number]["entry"];

type ReviewTexts = Texts["home"]["reviews"];

const relationLabel = ({ relation }: ReviewEntry, text: ReviewTexts) =>
  relation.discriminant === "other" ? relation.value.trim() : text.relations[relation.discriminant];

/** «переклад з англійської»; для української підпису немає. Слово «переклад», вписане в адмінці, не повторюємо. */
function translationLabel({ language }: ReviewEntry, { translation }: ReviewTexts) {
  if (language.discriminant === "uk") return undefined;
  if (language.discriminant !== "other") return translation[language.discriminant];
  const from = language.value.trim().replace(/^переклад\s+/i, "");
  return from ? typeset(translation.other(from)) : undefined;
}

/** «2026-12»: такі рядки можна порівнювати. */
const written = ({ year, month }: ReviewEntry) => `${year}-${month}`;

/** На сайті лише відгук, який не чернетка і на який автор дав згоду. */
const isPublished = ({ draft, consent }: ReviewEntry) => !draft && consent;

/** Відгуки для головної: за полем «Порядок», без порядку – у кінці, новіші перші. */
export async function getReviews(lang: Lang): Promise<ReviewCardData[]> {
  "use cache";
  workCacheLife();
  const text = getText(lang, "home").reviews;
  const all = await reader.collections.reviews.all();
  return all
    .filter(({ entry }) => isPublished(entry))
    .sort(
      (a, b) =>
        (a.entry.order ?? Infinity) - (b.entry.order ?? Infinity) ||
        written(b.entry).localeCompare(written(a.entry)) ||
        a.slug.localeCompare(b.slug),
    )
    .map(({ slug, entry }) => ({
      id: slug,
      name: entry.name,
      position: entry.position,
      relation: relationLabel(entry, text),
      headline: typeset(entry.headline.trim()),
      rest: entry.rest
        .split(/\n\s*\n/)
        .map((paragraph) => typeset(paragraph.trim()))
        .filter(Boolean),
      source: text.sources[entry.source],
      date: text.date(text.months[Number(entry.month) - 1], entry.year),
      // Поля «Оригінал» і «Посилання на оригінал» сюди не передаємо: на сайті їх не показуємо.
      translation: translationLabel(entry, text),
    }));
}
