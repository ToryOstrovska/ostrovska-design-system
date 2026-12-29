"use client";

import { useId } from "react";
import iconAddressBook from "@/assets/icon-address-book.svg";
import iconBallpen from "@/assets/icon-ballpen.svg";
import iconGitBranch from "@/assets/icon-git-branch.svg";
import iconLayoutGridAdd from "@/assets/icon-layout-grid-add.svg";
import iconMessageCircle from "@/assets/icon-message-circle.svg";
import iconMicrophone from "@/assets/icon-microphone.svg";
import iconNote from "@/assets/icon-note.svg";
import iconNotebook from "@/assets/icon-notebook.svg";
import iconPhoto from "@/assets/icon-photo.svg";
import iconRocket from "@/assets/icon-rocket.svg";
import iconRouteSquare from "@/assets/icon-route-square-2.svg";
import iconTemplate from "@/assets/icon-template.svg";
import iconTerminal from "@/assets/icon-terminal-2.svg";
import iconWaveform from "@/assets/icon-waveform.svg";
import iconZoomScan from "@/assets/icon-zoom-scan.svg";
import { Icon } from "@/components/SocialLinks/SocialLinks";
import "./AboutTools.css";
import { CarouselControls } from "./CarouselPaws";
import { Section, SectionHeading } from "./Section";
import { useCarousel } from "./useCarousel";

/** Тексти — дослівно з docs/about.md, розділ about-tools. Значки — за змістом дії, не логотипи сервісів. */
const groups = [
  {
    title: "Дизайн",
    tools: [
      { icon: iconBallpen, name: "Figma", note: "Макети, прототипи й дизайн-системи" },
      { icon: iconNote, name: "FigJam", note: "Дослідження, user flow, структура" },
      { icon: iconPhoto, name: "Photoshop", note: "Обробка фото й графіки" },
      { icon: iconNotebook, name: "Notion", note: "Кейси й нотатки" },
      { icon: iconMessageCircle, name: "Claude і Gemini", note: "Дослідження й нотатки" },
    ],
  },
  {
    title: "Сайти",
    tools: [
      { icon: iconTerminal, name: "Claude Code", note: "Збираю сайт за своїм макетом" },
      { icon: iconGitBranch, name: "GitHub", note: "Зберігаю код" },
      { icon: iconRocket, name: "Vercel", note: "Публікую сайт" },
      { icon: iconLayoutGridAdd, name: "Storybook", note: "Бібліотека компонентів" },
      { icon: iconTemplate, name: "Webflow і WordPress", note: "Сайти без коду" },
    ],
  },
  {
    title: "AI-автоматизація",
    tools: [
      { icon: iconRouteSquare, name: "n8n", note: "З’єдную сервіси й AI-агентів" },
      { icon: iconZoomScan, name: "OpenAI", note: "Оцінює заявки, малює картинки" },
      { icon: iconWaveform, name: "AssemblyAI", note: "Розшифровує дзвінки" },
      { icon: iconMicrophone, name: "Google AI Studio", note: "Озвучує тестові дзвінки" },
      { icon: iconAddressBook, name: "Zoho CRM і Klaviyo", note: "Картки клієнтів і розсилки" },
    ],
  },
];

/** Підпис лапки: «Група 2 з 3» або «Групи 1–2 з 3», якщо видно кілька груп. */
const groupLabel = (first: number, last: number) =>
  first === last ? `Група ${first + 1} з ${groups.length}` : `Групи ${first + 1}–${last + 1} з ${groups.length}`;

/** Слова з дефісом («AI-агентів») не рвуться. Не U+2011: його немає в шрифтах сайту. */
const keepHyphens = (text: string) =>
  text.split(/(\S+-\S+)/).map((part, i) => (i % 2 ? <span key={i} className="whitespace-nowrap">{part}</span> : part));

/**
 * Секція «Інструменти»: три групи по пʼять карток. Картки не натискаються, тож без hover.
 *
 * З 1024 — три групи в ряд, однакової висоти. 768 і 375 — карусель, як у «Як я працюю» (useCarousel, CarouselControls).
 * Стрічка йде до країв екрана (відʼємні поля = бічні поля сторінки), тож видно край наступної групи.
 * Без JavaScript і для друку групи стоять одна під одною (AboutTools.css).
 */
export function AboutTools() {
  const listId = useId();
  const { listRef, stops, active, scrollable, goTo } = useCarousel<HTMLUListElement>(groups.length, groupLabel);

  return (
    <Section id="about-tools" labelledBy="about-tools-title" tone="none" className="flex flex-col gap-6 md:gap-8">
      <SectionHeading id="about-tools-title">Інструменти</SectionHeading>

      <div data-reveal="text" className="flex flex-col gap-4 md:gap-6">
        {/* Контур фокусу — всередину: стрічка торкається країв екрана. -my-2 py-2 — щоб він не лягав на рамку груп. */}
        <ul
          id={listId}
          ref={listRef}
          role="list"
          aria-label="Групи інструментів"
          tabIndex={scrollable ? 0 : undefined}
          className="tools-strip relative -mx-gutter-mobile -my-2 flex snap-x snap-mandatory scroll-px-gutter-mobile gap-3 overflow-x-auto overscroll-x-contain px-gutter-mobile py-2 scrollbar-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent md:-mx-gutter-tablet md:scroll-px-gutter-tablet md:gap-6 md:px-gutter-tablet lg:m-0 lg:grid lg:grid-cols-3 lg:gap-4 lg:overflow-visible lg:p-0 xl:gap-6"
        >
          {groups.map((group) => (
            <li
              key={group.title}
              className="flex w-7/8 shrink-0 snap-start flex-col gap-4 rounded-card border border-line bg-tint-cream p-4 md:w-80 lg:w-auto xl:p-6"
            >
              <h3 className="text-lead font-semibold text-ink">{keepHyphens(group.title)}</h3>
              <ul role="list" className="flex flex-col gap-2">
                {group.tools.map((tool) => (
                  <li key={tool.name} className="flex items-center gap-3 rounded-field bg-surface p-3 xl:px-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-field bg-tint-cream text-ink">
                      <Icon src={tool.icon.src} size={20} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-body font-semibold text-ink">{tool.name}</p>
                      <p className="text-small text-balance text-ink-muted">{keepHyphens(tool.note)}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        <CarouselControls
          listId={listId}
          stops={stops}
          active={active}
          goTo={goTo}
          prevLabel="Попередня група"
          nextLabel="Наступна група"
          groupLabel="Гортання груп"
          className="tools-controls lg:hidden"
        />

        <p className="text-body text-pretty text-ink-muted">
          Також працюю з ChatGPT, NotebookLM, Telegram Bot API, Google Sheets і OpenRouter.
        </p>
      </div>
    </Section>
  );
}
