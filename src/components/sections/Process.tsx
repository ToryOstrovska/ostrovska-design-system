import { getText } from "@/i18n/server";
import type { Lang } from "@/lib/i18n";
import { typeset } from "@/lib/typography";
import { Section, SectionHeading } from "./Section";

/**
 * Секція «Як я працюю»: простий текст у двох частинах, без карток і номерів. Кроки — `ol`, решта — `ul`.
 *
 * До md частини одна під одною, з md — дві рівні колонки. Рядки в колонок спільні (subgrid: заголовок і три пункти),
 * тож лінії ліворуч і праворуч стоять на одній висоті за будь-якої довжини текстів.
 */
export function Process({ lang }: { lang: Lang }) {
  const text = getText(lang, "home").process;
  const parts = [
    { ...text.steps, List: "ol" },
    { ...text.always, List: "ul" },
  ] as const;
  return (
    <Section id="process" labelledBy="process-title" tone="surface" className="flex flex-col gap-6 md:gap-8">
      <SectionHeading id="process-title">{text.title}</SectionHeading>

      <div data-reveal="text" className="grid gap-8 md:grid-cols-2 md:gap-y-0 lg:gap-x-gutter">
        {parts.map(({ title, List, items }) => (
          <div key={title} className="md:row-span-4 md:grid md:grid-rows-subgrid">
            <h3 className="pb-4 font-display text-lead text-ink md:pb-6 lg:text-heading-sm">{typeset(title)}</h3>
            <List
              role="list"
              className="divide-y-2 divide-line md:row-span-3 md:grid md:grid-rows-subgrid"
            >
              {items.map((item) => (
                <li key={item.title} className="flex flex-col gap-1 py-4 first:pt-0 last:pb-0 md:py-6">
                  <h4 className="text-lead font-semibold text-ink">{typeset(item.title)}</h4>
                  <p className="text-body text-balance text-ink-muted">{typeset(item.text)}</p>
                </li>
              ))}
            </List>
          </div>
        ))}
      </div>
    </Section>
  );
}
