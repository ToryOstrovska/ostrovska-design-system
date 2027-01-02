import Image from "next/image";
import pictureClaudeCode from "@/assets/home-tools-claude-code.svg";
import pictureFigjam from "@/assets/home-tools-figjam.svg";
import pictureFigma from "@/assets/home-tools-figma.svg";
import pictureN8n from "@/assets/home-tools-n8n.svg";
import { getText } from "@/i18n/server";
import type { Lang } from "@/lib/i18n";
import { typeset } from "@/lib/typography";
import { Section, SectionHeading } from "./Section";

/** Малюнки в порядку пунктів словника (`home.tools.items`). */
const pictures = [pictureFigjam, pictureFigma, pictureClaudeCode, pictureN8n];

/** Колонка тексту вузька (на 320 — близько 120 px): довгі слова не склеюємо, інакше вони вилізли б за край. */
const narrow = (text: string) => typeset(text, { title: true });

/**
 * Секція «Чим я працюю»: пісочна панель на клітинці, чотири інструменти. Пункти не клікабельні, без hover.
 * Малюнки однакові в обох темах, `alt=""`: усе каже назва поруч.
 *
 * До md — рядки: малюнок ліворуч, текст і плашка праворуч. З md — сітка 2 × 2, з lg — чотири в ряд;
 * плашки в ряду на одній лінії (`mt-auto`, пункти ряду однаково високі).
 * Пункти проявляються по одному, зліва направо (`data-reveal="item"`, docs/motion.md, «Поява при гортанні»).
 */
export function HomeTools({ lang }: { lang: Lang }) {
  const text = getText(lang, "home").tools;
  return (
    <Section id="tools" labelledBy="tools-title" tone="grid-middle">
      <div className="flex flex-col gap-6 rounded-card border border-cabinet-line bg-cabinet p-6 md:gap-8 lg:p-8">
        <SectionHeading id="tools-title">{text.title}</SectionHeading>

        <ul role="list" className="grid gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-4 lg:gap-6">
          {text.items.map(({ name, title, text }, index) => (
            <li key={name} data-reveal="item" className="flex gap-4 md:flex-col md:gap-3">
              <Image src={pictures[index]} alt="" className="h-auto w-26 shrink-0 self-start rounded-field md:w-full" />
              <div className="flex min-w-0 flex-1 flex-col gap-2 md:gap-3">
                <h3 className="text-body font-semibold text-ink">{narrow(title)}</h3>
                <p className="text-body text-pretty text-ink-muted">{narrow(text)}</p>
                <p className="self-start rounded-control bg-ink px-4 py-1 text-small text-canvas md:mt-auto">{name}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
