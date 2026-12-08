import { Section, SectionHeading } from "./Section";

/**
 * Секція «Поза роботою»: заголовок і абзац, колонка до 960 px. Текст — дослівно з docs/about.md, розділ about-outside.
 * Галерея фото під текстом — окремий крок (docs/about.md).
 */
export function AboutOutside() {
  return (
    <Section
      id="about-outside"
      labelledBy="about-outside-title"
      tone="transparent"
      className="flex flex-col gap-6 md:gap-8"
    >
      <SectionHeading id="about-outside-title">Поза роботою</SectionHeading>
      <p className="max-w-240 text-body text-ink-muted">
        Колекціоную вінілові платівки: альбоми гуртів і виконавців, яких люблю. Живу з чоловіком і котом Локі, маємо
        невеликий сад. Люблю пекти смаколики, обожнюю аніме, фентезі-книги та серіали.
      </p>
    </Section>
  );
}
