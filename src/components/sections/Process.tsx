import { sectionHeading, sectionSpacing } from "./layout";

/** Секція «Як я працюю»: поки лише заголовок. Картки етапів — далі. */
export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className={sectionSpacing}>
      <h2 id="process-title" className={sectionHeading}>
        Як я працюю
      </h2>
    </section>
  );
}
