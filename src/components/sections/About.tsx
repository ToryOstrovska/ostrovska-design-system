import { sectionHeading, sectionSpacing } from "./layout";

/** Секція «Про мене»: поки лише заголовок. Фото й тексти — далі. */
export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className={sectionSpacing}>
      <h2 id="about-title" className={sectionHeading}>
        Про мене
      </h2>
    </section>
  );
}
