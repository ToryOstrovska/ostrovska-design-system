import { createReader } from "@keystatic/core/reader";
import type { ReviewCardData } from "@/src/components/sections/ReviewCard";
import keystaticConfig from "../keystatic.config";
import { typeset } from "./typography";
import { uiText } from "./ui-text";
import { workCacheLife } from "./work-pages";

const reader = createReader(process.cwd(), keystaticConfig);

type ReviewEntry = Awaited<ReturnType<typeof reader.collections.reviews.all>>[number]["entry"];

/** Підписи полів-списків беремо зі схеми Keystatic: вони записані лише там. */
const { schema } = keystaticConfig.collections.reviews;

const labelOf = (options: readonly { label: string; value: string }[], value: string) =>
  options.find((option) => option.value === value)?.label ?? value;

/** Окремий рядок під посадою, тож із великої літери, зокрема й свій текст («Інше»). */
const relationLabel = ({ relation }: ReviewEntry) => {
  const label =
    relation.discriminant === "other"
      ? relation.value.trim()
      : labelOf(schema.relation.discriminant.options, relation.discriminant);
  return label.charAt(0).toUpperCase() + label.slice(1);
};

/** «переклад з англійської»; для української підпису немає. Слово «переклад», вписане в адмінці, не повторюємо. */
function translationLabel({ language }: ReviewEntry) {
  const { translation } = uiText.reviews;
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
export async function getReviews(): Promise<ReviewCardData[]> {
  "use cache";
  workCacheLife();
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
      relation: relationLabel(entry),
      headline: typeset(entry.headline.trim()),
      rest: entry.rest
        .split(/\n\s*\n/)
        .map((paragraph) => typeset(paragraph.trim()))
        .filter(Boolean),
      source: labelOf(schema.source.options, entry.source),
      date: `${labelOf(schema.month.options, entry.month)} ${entry.year}`,
      // Поля «Оригінал» і «Посилання на оригінал» сюди не передаємо: на сайті їх не показуємо.
      translation: translationLabel(entry),
    }));
}
