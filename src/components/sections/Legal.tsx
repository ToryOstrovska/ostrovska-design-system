import Link from "next/link";
import type { ReactNode } from "react";
import { Section, SectionHeading } from "./Section";

const EMAIL = "viktoriiaostrovskade@gmail.com";

const linkStyle =
  "text-ink wrap-anywhere underline underline-fade decoration-1 underline-offset-4 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/**
 * Одна мовна версія юридичної сторінки (/impressum, /datenschutz): заголовок як на /about і колонка тексту до 760.
 * Фон однотонний: тексту багато, клітинки й зірочок немає (docs/layout.md, «Клітинка»).
 * Перша версія дає `h1` сторінки, друга — `h2`; розділи всередині — на рівень нижче (`LegalPart`).
 * Поява — лише CSS: `h1`, за ним увесь текст обох версій разом (`page-fade` у globals.css).
 */
export function LegalVersion({
  id,
  lang,
  headingLevel,
  title,
  children,
}: {
  id: string;
  /** Лише для німецької версії: мова сторінки — `uk`. */
  lang?: "de";
  headingLevel: 1 | 2;
  title: ReactNode;
  children: ReactNode;
}) {
  return (
    <Section id={id} labelledBy={`${id}-title`} lang={lang} tone="canvas">
      <div className="flex w-full max-w-form flex-col gap-8 text-body text-pretty text-ink-muted">
        <div className={headingLevel === 1 ? "page-fade" : "page-fade-late"}>
          <SectionHeading id={`${id}-title`} headingLevel={headingLevel}>
            {title}
          </SectionHeading>
        </div>
        <div className="page-fade-late flex flex-col gap-8">{children}</div>
      </div>
    </Section>
  );
}

/** Розділ юридичного тексту. Заголовок — як `h3` на /about; рівень: `2` у першій версії сторінки, `3` — у другій. */
export function LegalPart({
  id,
  headingLevel,
  title,
  children,
}: {
  id: string;
  headingLevel: 2 | 3;
  title: string;
  children: ReactNode;
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";

  return (
    <section id={id} className="flex flex-col gap-2">
      <Heading className="text-body font-semibold text-ink md:text-lead md:font-normal">{title}</Heading>
      {children}
    </section>
  );
}

/** Посилання в окремому рядку, не в реченні: зона натискання від 24 px. Рядки — окремі `<p>`, щоб зони не лягали на сусідній текст. */
const rowLinkStyle = `${linkStyle} py-2`;

/** `row` — пошта стоїть окремим рядком (/impressum), а не в реченні. */
export function LegalMail({ row = false }: { row?: boolean }) {
  return (
    <a href={`mailto:${EMAIL}`} className={row ? rowLinkStyle : linkStyle}>
      {EMAIL}
    </a>
  );
}

/** Посилання на сторінку з формою, окремим рядком. */
export function LegalContactLink({ children }: { children: ReactNode }) {
  return (
    <Link href="/contact" className={rowLinkStyle}>
      {children}
    </Link>
  );
}
