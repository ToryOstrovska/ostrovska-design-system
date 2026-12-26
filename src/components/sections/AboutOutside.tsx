import { AboutGallery } from "./AboutGallery";
import { Section, SectionHeading } from "./Section";

/** Зірочки на полях (docs/layout.md, «Зірочки»). 768 — порожнє місце в рядку заголовка; з 1024 — там само (1440 — праворуч від колонки 960) і ліве поле біля галереї. */
const stars = [
  "hidden md:block right-10 top-4 size-3 text-decor-star-1 lg:text-decor-star-4 xl:right-24",
  "hidden lg:block -left-10 bottom-1/3 size-1.5 text-decor-star-2",
];

/**
 * Секція «Поза роботою»: заголовок, абзац (колонка до 960 px) і 8 фото-поляроїдів на всю ширину контенту.
 * Текст — дослівно з docs/about.md, розділ about-outside.
 */
export function AboutOutside() {
  return (
    <Section
      id="about-outside"
      labelledBy="about-outside-title"
      tone="none"
      stars={stars}
      className="flex flex-col gap-6 md:gap-8"
    >
      <SectionHeading id="about-outside-title">Поза роботою</SectionHeading>
      <p data-reveal="text" className="max-w-240 text-body text-ink-muted">
        Колекціоную вінілові платівки: альбоми гуртів і виконавців, яких люблю. Живу з чоловіком і котом Локі, маємо
        невеликий сад. Люблю пекти смаколики, обожнюю аніме, фентезі-книги та серіали.
      </p>
      <AboutGallery />
    </Section>
  );
}
