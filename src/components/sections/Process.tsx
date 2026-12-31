import { typeset } from "@/lib/typography";
import { Section, SectionHeading } from "./Section";

/** Тексти — дослівно з docs/homepage.md, розділ process. `\u00a0` — пари, які не рвуться між рядками. */
const parts = [
  {
    title: "Крок за кроком",
    List: "ol",
    items: [
      {
        title: "Спершу розбираюся, навіщо",
        text: "Не малюю екран, поки не зрозумію, для кого він і яку задачу вирішує.",
      },
      {
        title: "Думаю про всі стани",
        text: "Помилка оплати, порожній пошук, мобільна версія, контраст кольорів.",
      },
      {
        title: "Передаю без здогадок",
        text: "Описую компоненти, стани й поведінку на\u00a0всіх\u00a0ширинах.",
      },
    ],
  },
  {
    title: "Протягом усієї роботи",
    List: "ul",
    items: [
      {
        title: "Бережу дані ваших клієнтів",
        text: "У формах прошу лише потрібне й враховую європейські правила захисту даних (DSGVO\u00a0/\u00a0GDPR).",
      },
      {
        title: "Пояснюю простими словами",
        text: "Ви розумієте, що я роблю і навіщо. Цього навчили 8\u00a0років у підтримці.",
      },
    ],
  },
] as const;

/**
 * Секція «Як я працюю»: простий текст у двох частинах, без карток і номерів. Кроки — `ol`, решта — `ul`.
 *
 * До md частини одна під одною, з md — дві рівні колонки. Рядки в колонок спільні (subgrid: заголовок і три пункти),
 * тож лінії ліворуч і праворуч стоять на одній висоті за будь-якої довжини текстів.
 */
export function Process() {
  return (
    <Section id="process" labelledBy="process-title" tone="surface" className="flex flex-col gap-6 md:gap-8">
      <SectionHeading id="process-title">Як я працюю</SectionHeading>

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
