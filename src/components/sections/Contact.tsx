import { ContactForm } from "./ContactForm";
import { Section, SectionHeading } from "./Section";
import { StarLayer } from "./StarLayer";

/**
 * Декоративні зірочки contact (docs/homepage.md: «Декоративні зірочки», на 375 сховані).
 * На макеті contact 1440 їх немає, тому — кілька зірок обабіч заголовка (з 768) і в бічних
 * полях біля форми (з 1440, де між формою 760 і краєм контейнера ~268 px).
 */
const stars = [
  "hidden md:block left-1/10 top-16 size-1.5 text-line",
  "hidden md:block right-1/10 top-20 size-3 text-accent opacity-50",
  "hidden xl:block left-1/12 top-1/2 size-3 text-line",
  "hidden xl:block right-1/12 top-2/3 size-1.5 text-line",
  "hidden xl:block left-1/8 bottom-24 size-1.5 text-accent opacity-50",
];

/**
 * Секція заявки: заголовок по центру й форма (docs/homepage.md, розділ contact).
 * Форма — `w-full max-w-form mx-auto`: на 375 і 768 на всю ширину контенту, з 1024 — 760 px по центру.
 */
export function Contact() {
  return (
    <Section
      id="contact"
      labelledBy="contact-title"
      tone="dots"
      decor={<StarLayer items={stars} className="overflow-hidden" />}
      className="flex flex-col items-center gap-8 text-center"
    >
      <SectionHeading id="contact-title">Розкажіть про свій проєкт</SectionHeading>
      <div className="mx-auto w-full max-w-form text-left">
        <ContactForm />
      </div>
    </Section>
  );
}
