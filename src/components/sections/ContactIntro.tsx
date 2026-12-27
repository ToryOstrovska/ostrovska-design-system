import { getText } from "@/i18n/server";
import type { Lang } from "@/lib/i18n";
import { SectionHeading } from "./Section";

/**
 * Заголовок сторінки /contact: H1 і лід. Тексти — дослівно з docs/contact.md, розділ contact-intro.
 * Лід — до 760 px; на 1024 — до 640, щоб його не торкалась бульбашка над формою.
 */
export function ContactIntro({ lang }: { lang: Lang }) {
  const text = getText(lang, "contact");
  return (
    <section id="contact-intro" aria-labelledby="contact-intro-title" className="flex flex-col gap-4">
      <SectionHeading id="contact-intro-title" headingLevel={1}>
        {text.title}
      </SectionHeading>
      {/* Без data-enter: найбільший текст першого екрана видно одразу (docs/motion.md, «Перший екран»). */}
      <p className="max-w-190 text-lead text-ink lg:max-w-160 xl:max-w-190">
        {text.lead}
      </p>
    </section>
  );
}
