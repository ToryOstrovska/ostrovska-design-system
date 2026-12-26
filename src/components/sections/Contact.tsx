import Link from "next/link";
import { ContactForm } from "./ContactForm";
import { Section, SectionHeading } from "./Section";

/**
 * Секція заявки: заголовок по центру, форма й рядок з посиланням на /contact (docs/homepage.md, розділ contact).
 * Фон у клітинку, без зірочок (як у макеті 353:76858): `grid-end`, тож клітинка
 * переходять у верх футера без стику.
 * Форма — `w-full max-w-form mx-auto`: на 375 і 768 на всю ширину контенту, з 1024 — 760 px по центру.
 */
export function Contact() {
  return (
    <Section id="contact" labelledBy="contact-title" tone="grid-end" className="flex flex-col items-center gap-8 text-center">
      <SectionHeading id="contact-title">Розкажіть про свій проєкт</SectionHeading>
      <div data-reveal="text" className="flex w-full flex-col items-center gap-8">
        <div className="mx-auto w-full max-w-form text-left">
          <ContactForm />
        </div>
        {/* Рядок — у секції, не у формі: та сама форма стоїть і на /contact. */}
        <p className="text-body text-ink-muted">
          Інші способи зв’язку –{" "}
          <Link
            href="/contact"
            className="inline-block min-h-6 text-ink underline decoration-1 underline-offset-2 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            на сторінці «Контакти»
          </Link>
        </p>
      </div>
    </Section>
  );
}
