import { sectionHeading, sectionSpacing } from "./layout";

/** Секція «З чим допомагаю»: поки лише заголовок. Картки послуг — далі. */
export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className={sectionSpacing}>
      <h2 id="services-title" className={sectionHeading}>
        З чим допомагаю
      </h2>
    </section>
  );
}
