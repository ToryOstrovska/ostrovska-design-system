import { Section, SectionHeading } from "./Section";

/** Секція «Про мене»: поки лише заголовок. Фото й тексти — далі. */
export function About() {
  return (
    <Section id="about" labelledBy="about-title" tone="surface">
      <SectionHeading id="about-title">Про мене</SectionHeading>
    </Section>
  );
}
