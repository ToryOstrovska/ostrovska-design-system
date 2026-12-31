import Link from "next/link";
import type { ReactNode } from "react";
import iconCheck from "@/assets/icon-check.svg";
import { PageLink } from "@/components/PageLink/PageLink";
import { chipShape } from "@/components/RadioChips/chip";
import { langNames, langs, localePath, type Lang } from "@/lib/i18n";
import type { LegalPageId } from "@/lib/legal";
import { Section, SectionHeading } from "./Section";

const EMAIL = "viktoriiaostrovskade@gmail.com";

const linkStyle =
  "text-ink wrap-anywhere underline underline-fade decoration-1 underline-offset-4 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const chooseLang: Record<Lang, string> = { uk: "Мова сторінки", de: "Sprache der Seite", en: "Page language" };

/** Вибір мови: звичайні посилання у вигляді чипів `RadioChips`, працюють без JavaScript. Поточну позначає ще й галочка, не лише колір. */
function LegalLangs({ page, current }: { page: LegalPageId; current: Lang }) {
  return (
    <nav aria-label={chooseLang[current]}>
      <ul className="flex flex-wrap gap-2">
        {langs.map((lang) => {
          const active = lang === current;
          return (
            <li key={lang} className="flex">
              <Link
                href={localePath(lang, `/${page}`)}
                lang={lang}
                hrefLang={lang}
                aria-current={active ? "page" : undefined}
                className={`${chipShape} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  active
                    ? "border-action bg-action text-canvas"
                    : "border-ink-muted bg-surface text-ink hover:border-ink hover:bg-ink/5"
                }`}
              >
                {active && (
                  <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4 shrink-0">
                    <use href={`${iconCheck.src}#icon`} />
                  </svg>
                )}
                {langNames[lang]}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/**
 * Уся юридична сторінка (/impressum, /datenschutz) однією мовою: `<main lang>`, вибір мови, `h1` як на /about
 * і колонка тексту до 760. Фон однотонний: тексту багато, клітинки й зірочок немає (docs/layout.md, «Клітинка»).
 * Поява — лише CSS: `h1`, за ним увесь текст разом (`page-fade` у globals.css). Вибір мови видно одразу.
 */
export function LegalPage({
  page,
  lang,
  title,
  children,
}: {
  page: LegalPageId;
  lang: Lang;
  title: ReactNode;
  children: ReactNode;
}) {
  const id = `${page}-${lang}`;

  return (
    <main lang={lang} className="flex-1">
      <Section id={id} labelledBy={`${id}-title`} tone="canvas">
        <div className="flex w-full max-w-form flex-col gap-8 text-body text-pretty text-ink-muted">
          <LegalLangs page={page} current={lang} />
          <div className="page-fade">
            <SectionHeading id={`${id}-title`} headingLevel={1}>
              {title}
            </SectionHeading>
          </div>
          <div className="page-fade-late flex flex-col gap-8">{children}</div>
        </div>
      </Section>
    </main>
  );
}

/** Розділ юридичного тексту, `h2`. Вигляд заголовка — як `h3` на /about. */
export function LegalPart({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="flex flex-col gap-2">
      <h2 className="text-body font-semibold text-ink md:text-lead md:font-normal">{title}</h2>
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

/** Посилання на сторінку з формою мовою сторінки, окремим рядком. */
export function LegalContactLink({ children }: { children: ReactNode }) {
  return (
    <PageLink href="/contact" className={rowLinkStyle}>
      {children}
    </PageLink>
  );
}

/** Посилання на німецьку версію цієї самої сторінки, у реченні. */
export function LegalGermanLink({ page, children }: { page: LegalPageId; children: ReactNode }) {
  return (
    <Link href={localePath("de", `/${page}`)} hrefLang="de" className={linkStyle}>
      {children}
    </Link>
  );
}

/** Посилання на інший сайт, у реченні: політика стороннього сервісу. Відкривається в тій самій вкладці. */
export function LegalExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className={linkStyle}>
      {children}
    </a>
  );
}
