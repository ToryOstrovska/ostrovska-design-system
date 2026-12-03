import { Section, SectionHeading } from "./Section";

/** Секція «Як я працюю»: поки лише заголовок. Картки етапів — далі. */
export function Process() {
  return (
    <Section id="process" labelledBy="process-title" tone="surface">
      <SectionHeading id="process-title">Як я працюю</SectionHeading>
    </Section>
  );
}
