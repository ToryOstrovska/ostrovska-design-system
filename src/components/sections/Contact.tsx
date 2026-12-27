import { PageLink } from "@/components/PageLink/PageLink";
import { getText } from "@/i18n/server";
import type { Lang } from "@/lib/i18n";
import { ContactForm } from "./ContactForm";
import { Section, SectionHeading } from "./Section";

/** Зірочки на полях (docs/layout.md, «Зірочки»): до `lg` — над заголовком і під формою, з `lg` — обабіч форми. */
const stars = [
  "md:hidden left-1 -top-7 size-1.5 text-decor-star-3",
  "md:hidden right-1 -bottom-7 size-1.5 text-decor-star-2",
  "hidden md:block lg:hidden left-6 -top-7 size-3 text-decor-star-2",
  "hidden md:block lg:hidden right-16 -top-8 size-1.5 text-decor-star-4",
  "hidden md:block lg:hidden right-8 -bottom-8 size-3 text-decor-star-3",
  "hidden lg:block -left-8 top-40 size-3 text-decor-star-3 xl:left-24",
  "hidden lg:block -left-3 bottom-32 size-1.5 text-decor-star-2 xl:left-40",
  "hidden lg:block -right-10 top-24 size-1.5 text-decor-star-4 xl:right-36",
  "hidden lg:block -right-6 bottom-48 size-3.75 text-decor-star-2 xl:right-20",
];

/**
 * Секція заявки: заголовок по центру, форма й рядок з посиланням на /contact (docs/homepage.md, розділ contact).
 * Фон у клітинку із зірочками на полях: `grid-end`, тож клітинка переходить у верх футера без стику.
 * Форма — `w-full max-w-form mx-auto`: на 375 і 768 на всю ширину контенту, з 1024 — 760 px по центру.
 */
export function Contact({ lang }: { lang: Lang }) {
  const text = getText(lang, "home").contact;
  return (
    <Section id="contact" labelledBy="contact-title" tone="grid-end" stars={stars} className="flex flex-col items-center gap-8 text-center">
      <SectionHeading id="contact-title">{text.title}</SectionHeading>
      <div data-reveal="text" className="flex w-full flex-col items-center gap-8">
        <div className="mx-auto w-full max-w-form text-left">
          <ContactForm />
        </div>
        {/* Рядок — у секції, не у формі: та сама форма стоїть і на /contact. */}
        <p className="text-body text-ink-muted">
          {text.other}{" "}
          <PageLink
            href="/contact"
            className="inline-block min-h-6 text-ink underline underline-fade decoration-1 underline-offset-2 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {text.otherLink}
          </PageLink>
        </p>
      </div>
    </Section>
  );
}
