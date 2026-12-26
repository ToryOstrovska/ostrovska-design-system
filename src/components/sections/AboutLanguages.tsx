import { Section, SectionHeading } from "./Section";

/** Тексти — дослівно з docs/about.md, розділ about-languages. */
const languages = [
  { name: "Українська", level: "рідна", note: "мова роботи й спілкування" },
  { name: "Англійська", level: "A2", note: "вільно листуюся, вчу далі" },
  { name: "Німецька", level: "A2", note: "для щоденного життя й роботи" },
];

/**
 * Секція «Мови»: три клітинки на спільній картці `canvas`, фон секції `surface`. Будова однакова на всіх ширинах:
 * назва ліворуч і рівень праворуч (`text-accent`, жирний, в один рядок), під ними дрібне пояснення `ink-muted`.
 * 375 — клітинки одна під одною; з 768 — три в рядок.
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
      <dl data-reveal="card" className="grid divide-y divide-line rounded-card bg-canvas md:grid-cols-3 md:divide-x md:divide-y-0">
        {languages.map((language) => (
          <div
            key={language.name}
            data-reveal="text"
            className="grid grid-cols-[1fr_auto] content-start items-baseline gap-x-4 gap-y-1 px-6 py-4 md:py-6"
          >
            <dt className="text-body font-semibold text-ink">{language.name}</dt>
            <dd className="text-body font-semibold whitespace-nowrap text-accent">{language.level}</dd>
            <dd className="col-span-2 text-small text-ink-muted">{language.note}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
