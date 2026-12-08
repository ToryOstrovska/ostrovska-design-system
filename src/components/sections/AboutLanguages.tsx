import { Section, SectionHeading } from "./Section";

/** Тексти — дослівно з docs/about.md, розділ about-languages. */
const languages = [
  { name: "Українська", level: "рідна" },
  { name: "Англійська", level: "вільно листуюся, підтягую до B1" },
  { name: "Німецька", level: "базова, для щоденного життя" },
];

/**
 * Секція «Мови»: три клітинки «мова — рівень» на спільній картці `canvas`, фон секції `surface`.
 * 375 — список одне під одним (мова ліворуч, рівень праворуч); з 768 — три клітинки в рядок.
 */
export function AboutLanguages() {
  return (
    <Section
      id="about-languages"
      labelledBy="about-languages-title"
      tone="surface"
      className="flex flex-col gap-6 md:gap-8"
    >
      <SectionHeading id="about-languages-title">Мови</SectionHeading>
      <dl className="grid divide-y divide-line rounded-card bg-canvas md:grid-cols-3 md:divide-x md:divide-y-0">
        {languages.map((language) => (
          <div
            key={language.name}
            className="flex items-center justify-between gap-4 px-6 py-4 md:flex-col md:items-start md:justify-start md:gap-2 md:py-6"
          >
            <dt className="text-body font-semibold text-ink">{language.name}</dt>
            <dd className="text-right text-small text-ink-muted md:text-left">{language.level}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
