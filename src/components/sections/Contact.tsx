import { Section, SectionHeading } from "./Section";

/** Секція заявки: поки лише заголовок. Форма — далі. */
export function Contact() {
  return (
    <Section id="contact" labelledBy="contact-title">
      <SectionHeading id="contact-title">Розкажіть про свій проєкт</SectionHeading>
    </Section>
  );
}
