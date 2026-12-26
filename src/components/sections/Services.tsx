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
 * Секція «З чим допомагаю»: заголовок і 3 картки послуг.
 * 375 і 768 — картки одна під одною на всю ширину; 1024 і 1440 — 3 в ряд однакової висоти.
 */
export function Services() {
  return (
    <Section id="services" labelledBy="services-title" tone="surface" className="flex flex-col gap-6 lg:gap-8">
      <SectionHeading id="services-title">З чим допомагаю</SectionHeading>
      <ul data-reveal="text" className="grid gap-4 lg:grid-cols-3 lg:gap-6">
        {services.map((service) => (
          <li key={service.number} className="flex">
            <InfoCard {...service} className="w-full" />
          </li>
        ))}
      </ul>
    </Section>
  );
}
