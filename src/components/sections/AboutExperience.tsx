import { Section, SectionHeading } from "./Section";
import { getText } from "@/i18n/server";
import { defaultLang, type Lang } from "@/lib/i18n";
import { AutomationLink } from "./WorkLink";

/** Зірочки на полях (docs/layout.md, «Зірочки»). 1024 — ліве поле; 1440 — праворуч від колонки 960. */
const stars = [
  "hidden lg:block -left-11 top-20 size-3 text-decor-star-2 xl:right-16 xl:left-auto",
];

/** Під яким пунктом словника (`about.experience.items`) стоїть посилання «Мої автоматизації». */
const AUTOMATION_ITEM = 3;

/**
 * Секція «З чим я працювала»: заголовок і список із пʼяти пунктів (назва жирним, під нею опис), колонка до 960 px.
 * `automation` — чи є опублікований кейс автоматизації.
 */
export function AboutExperience({ automation = false, lang }: { automation?: boolean; lang: Lang }) {
  const text = getText(lang, "about").experience;
  return (
    <Section
      id="about-experience"
      labelledBy="about-experience-title"
      tone="none"
      stars={stars}
      className="flex flex-col gap-6 md:gap-8"
    >
      <SectionHeading id="about-experience-title">{text.title}</SectionHeading>
      <ul role="list" data-reveal="text" className="flex max-w-240 flex-col gap-6">
        {text.items.map(({ title, text }, index) => (
          <li key={title} className="flex flex-col gap-2">
            <h3 className="text-body font-bold text-ink">{title}</h3>
            <p className="text-body text-ink-muted">{text}</p>
            {index === AUTOMATION_ITEM && (automation || lang === defaultLang) && (
              <div className="text-accent">
                <AutomationLink lang={lang} published={automation} />
              </div>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
