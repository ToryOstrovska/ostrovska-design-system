import iconArrow from "@/assets/icon-arrow-up-right.svg";
import "@/components/Button/Arrow.css";
import { Icon, NewTabHint } from "@/components/SocialLinks/SocialLinks";
import { Section, SectionHeading } from "./Section";

/** Тексти — дослівно з docs/about.md, розділ about-dou. */
const posts = [
  {
    title: "ШІ зробив, ШІ перевірив, ШІ похвалив: що я зрозуміла про навчання UX/UI",
    kind: "стаття",
    date: "жовтень 2026",
    href: "https://dou.ua/forums/topic/62584/",
  },
  {
    title: "Як один фідбек може змінити підхід школи до навчання",
    kind: "допис",
    date: "листопад 2026",
    href: "https://dou.ua/forums/topic/63242/",
  },
];

/** Зірочка на полі (docs/layout.md, «Зірочки»), з 1024 — праве поле: у наступної секції вона ліворуч. */
const stars = ["hidden lg:block -right-11 top-24 size-3 text-decor-star-2"];

/** Секція «Пишу на DOU»: рядки-посилання на всю ширину колонки (960 px), між ними лінія. */
export function AboutDou() {
  return (
    <Section id="about-dou" labelledBy="about-dou-title" tone="none" stars={stars} className="flex flex-col gap-4 md:gap-6">
      <SectionHeading id="about-dou-title">Пишу на DOU</SectionHeading>
      <ul role="list" data-reveal="text" className="flex max-w-240 flex-col divide-y divide-line">
        {posts.map(({ title, kind, date, href }) => (
          <li key={href}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start justify-between gap-4 py-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:gap-6"
            >
              <span className="flex min-w-0 flex-col gap-2">
                <span className="text-body font-semibold text-pretty text-ink decoration-2 underline-offset-4 underline-reveal group-hover:decoration-current md:text-lead md:font-semibold">
                  {title}
                </span>
                <span className="text-small text-ink-muted">
                  {kind} · {date}
                  <NewTabHint />
                </span>
              </span>
              <Icon src={iconArrow.src} size={16} className="arrow-nudge mt-1" />
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
