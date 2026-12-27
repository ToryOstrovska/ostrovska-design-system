import { Accordion } from "@/components/Accordion/Accordion";
import { InfoCard } from "@/components/InfoCard/InfoCard";
import { getText } from "@/i18n/server";
import type { Lang } from "@/lib/i18n";
import { Section, SectionHeading } from "./Section";

/**
 * Секція «З чим допомагаю»: заголовок і 3 послуги.
 * 375 і 768 — акордеон у спільній картці, перший пункт відкрито; 1024 і 1440 — 3 картки в ряд однакової висоти.
 * У розмітці є обидва вигляди, зайвий сховано через `display: none`, тож скрінрідер чує текст один раз.
 */
export function Services({ lang }: { lang: Lang }) {
  const text = getText(lang, "home").services;
  const services = text.items.map((item, index) => ({ ...item, number: String(index + 1).padStart(2, "0") }));

  return (
    <Section id="services" labelledBy="services-title" tone="surface" className="flex flex-col gap-6 lg:gap-8">
      <SectionHeading id="services-title">{text.title}</SectionHeading>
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
