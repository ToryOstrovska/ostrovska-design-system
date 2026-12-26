import { Accordion } from "@/components/Accordion/Accordion";
import { InfoCard } from "@/components/InfoCard/InfoCard";
import { Section, SectionHeading } from "./Section";

/** Тексти — дослівно з docs/homepage.md, розділ services. */
const services = [
  {
    number: "01",
    title: "Сайт або застосунок для магазину",
    text: "Від дослідження покупців до клікабельного прототипу: каталог, картка товару, кошик і оформлення замовлення з телефона.",
  },
  {
    number: "02",
    title: "Редизайн кошика й оформлення",
    text: "Знаходжу, де покупці зупиняються, і перемальовую ці екрани з усіма станами: помилка оплати, порожній пошук, мобільна версія.",
  },
  {
    number: "03",
    title: "Лендинг, який можна запустити",
    text: "Макет у Figma і, якщо треба, живий сайт, зібраний разом з AI, як цей.",
  },
];

/**
 * Секція «З чим допомагаю»: заголовок і 3 послуги.
 * 375 і 768 — акордеон у спільній картці, перший пункт відкрито; 1024 і 1440 — 3 картки в ряд однакової висоти.
 * У розмітці є обидва вигляди, зайвий сховано через `display: none`, тож скрінрідер чує текст один раз.
 */
export function Services() {
  return (
    <Section id="services" labelledBy="services-title" tone="surface" className="flex flex-col gap-6 lg:gap-8">
      <SectionHeading id="services-title">З чим допомагаю</SectionHeading>
      <div data-reveal="text">
        <ul role="list" className="divide-y divide-line overflow-hidden rounded-card bg-canvas lg:hidden">
          {services.map(({ number, title, text }, index) => (
            <li key={number}>
              <Accordion variant="row" number={number} title={title} headingLevel={3} defaultOpen={index === 0}>
                <p className="text-body text-ink-muted">{text}</p>
              </Accordion>
            </li>
          ))}
        </ul>
        <ul role="list" className="hidden grid-cols-3 gap-6 lg:grid">
          {services.map((service) => (
            <li key={service.number} className="flex">
              <InfoCard {...service} className="w-full" />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
