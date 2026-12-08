import { ContactForm } from "./ContactForm";
import { Section, SectionHeading } from "./Section";

/**
 * Секція заявки: заголовок по центру й форма (docs/homepage.md, розділ contact).
 * Фон із крапками, без зірочок (як у макеті 353:76858): секція прозора, крапки — від обгортки в app/layout.tsx,
 * спільні з верхом футера.
 * Форма — `w-full max-w-form mx-auto`: на 375 і 768 на всю ширину контенту, з 1024 — 760 px по центру.
 */
export function Contact() {
  return (
    <Section id="contact" labelledBy="contact-title" tone="transparent" className="flex flex-col items-center gap-8 text-center">
      <SectionHeading id="contact-title">Розкажіть про свій проєкт</SectionHeading>
      <div className="mx-auto w-full max-w-form text-left">
        <ContactForm />
      </div>
    </Section>
  );
}
