import { Button } from "@/components/Button/Button";
import { NewTabHint } from "@/components/SocialLinks/SocialLinks";
import { getText } from "@/i18n/server";
import type { Lang } from "@/lib/i18n";
import { Section, SectionHeading } from "./Section";

/** Зірочки на полях (docs/layout.md, «Зірочки»). 375 — два куточки; з 768 — порожнє місце праворуч від кнопок, з 1024 — ще й у рядку заголовка. */
const stars = [
  "md:hidden right-1 -top-7 size-1.5 text-decor-star-3",
  "md:hidden left-1 -bottom-7 size-1.5 text-decor-star-4",
  "hidden md:block right-12 bottom-4 size-3 text-decor-star-3 lg:right-8",
  "hidden lg:block right-28 top-4 size-3.75 text-decor-star-1",
];

/**
 * Заклик наприкінці /about: заголовок, текст і дві кнопки. Тексти — дослівно з docs/about.md, розділ about-cta.
 * «Написати мені» веде на сторінку /contact.
 * 375 — кнопки на всю ширину одна під одною; з 768 — у рядок.
 */
export function AboutCta({ lang }: { lang: Lang }) {
  const text = getText(lang, "about").cta;
  return (
    <Section id="about-cta" labelledBy="about-cta-title" tone="none" stars={stars} className="flex flex-col gap-6 md:gap-8">
      <SectionHeading id="about-cta-title">{text.title}</SectionHeading>
      <div data-reveal="text" className="flex flex-col gap-6 md:gap-8">
        <p className="max-w-240 text-body text-ink">
          {text.text}
        </p>
        <div className="flex flex-col gap-4 md:flex-row md:flex-wrap">
          <Button size="lg" href="/contact" className="w-full md:w-auto">
            {text.contact}
          </Button>
          <Button
            size="lg"
            variant="secondary"
            href="https://www.linkedin.com/in/viktoriia-ostrovska-designer"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full md:w-auto"
          >
            <span>
              {text.linkedin} <span aria-hidden="true" className="arrow-nudge">↗</span>
              <NewTabHint />
            </span>
          </Button>
        </div>
      </div>
    </Section>
  );
}
