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

/** Тексти відгуку мовою сторінки, або `null`: перекладу немає. Українські — самі поля картки. */
function reviewTexts(entry: ReviewEntry, lang: Lang) {
  if (lang === "uk") {
    const { relation, language } = entry;
    return {
      name: entry.name,
      headline: entry.headline,
      rest: entry.rest,
      position: entry.position,
      relation: relation.discriminant === "other" ? relation.value : "",
      language: language.discriminant === "other" ? language.value : "",
    };
  }
  const text = entry[lang];
  return text.headline.trim() ? { ...text, name: text.name.trim() || entry.name, position: text.position.trim() || entry.position } : null;
}

type ReviewTranslation = NonNullable<ReturnType<typeof reviewTexts>>;

/** Окремий рядок під імʼям, тож із великої літери, зокрема й свій текст («Інше»). */
const relationLabel = ({ relation }: ReviewEntry, own: ReviewTranslation, text: ReviewTexts) => {
  const label = relation.discriminant === "other" ? own.relation.trim() : text.relations[relation.discriminant];
  return label.charAt(0).toUpperCase() + label.slice(1);
};

/** «переклад з англійської»; відгук мовою сторінки — без підпису. Слово «переклад», вписане в адмінці, не повторюємо. */
function translationLabel({ language }: ReviewEntry, own: ReviewTranslation, { translation }: ReviewTexts, lang: Lang) {
  if (language.discriminant === lang) return undefined;
  if (language.discriminant !== "other") return translation[language.discriminant];
  const from = own.language.trim().replace(/^переклад\s+/i, "");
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
    .flatMap(({ slug, entry }) => {
      const own = reviewTexts(entry, lang);
      return own ? [{ slug, entry, own }] : [];
    })
    .map(({ slug, entry, own }) => ({
      id: slug,
      name: own.name,
      position: own.position,
      relation: relationLabel(entry, own, text),
      headline: typeset(own.headline.trim()),
      rest: own.rest
        .split(/\n\s*\n/)
        .map((paragraph) => typeset(paragraph.trim()))
        .filter(Boolean),
      source: text.sources[entry.source],
      date: text.date(text.months[Number(entry.month) - 1], entry.year),
      // Поля «Оригінал» і «Посилання на оригінал» сюди не передаємо: на сайті їх не показуємо.
      translation: translationLabel(entry, own, text, lang),
    }));
}
