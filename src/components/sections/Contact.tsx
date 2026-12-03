import { sectionHeading, sectionSpacing } from "./layout";

/** Секція заявки: поки лише заголовок. Форма — далі. */
export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className={sectionSpacing}>
      <h2 id="contact-title" className={sectionHeading}>
        Розкажіть про свій проєкт
      </h2>
    </section>
  );
}
