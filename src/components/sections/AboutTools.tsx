"use client";

import { useCallback, useId } from "react";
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
import { useText } from "@/i18n/client";
import { Icon } from "@/components/SocialLinks/SocialLinks";
import "./AboutTools.css";
import { CarouselControls } from "./CarouselPaws";
import { Section, SectionHeading } from "./Section";
import { useCarousel } from "./useCarousel";

/** Значки за групами, у порядку карток словника (`about.tools.groups`): за змістом дії, не логотипи сервісів. */
const icons = [
  [iconBallpen, iconNote, iconPhoto, iconNotebook, iconMessageCircle],
  [iconTerminal, iconGitBranch, iconRocket, iconLayoutGridAdd, iconTemplate],
  [iconRouteSquare, iconZoomScan, iconWaveform, iconMicrophone, iconAddressBook],
];

/** Слова з дефісом («AI-агентів») не рвуться. Не U+2011: його немає в шрифтах сайту. */
const keepHyphens = (text: string) =>
  text.split(/(\S+-\S+)/).map((part, i) => (i % 2 ? <span key={i} className="whitespace-nowrap">{part}</span> : part));

/**
 * Секція «Інструменти»: три групи по пʼять карток. Картки не натискаються, тож без hover.
 *
 * З 1024 — три групи в ряд, однакової висоти. 768 і 375 — карусель (useCarousel, CarouselControls).
 * Стрічка йде до країв екрана (відʼємні поля = бічні поля сторінки), тож видно край наступної групи.
 * Без JavaScript і для друку групи стоять одна під одною (AboutTools.css).
 */
export function AboutTools() {
  const text = useText("about").tools;
  const count = text.groups.length;
  const groupLabel = useCallback((first: number, last: number) => text.position(first, last, count), [text, count]);
  const listId = useId();
  const { listRef, stops, active, scrollable, goTo } = useCarousel<HTMLUListElement>(count, groupLabel);

  return (
    <Section id="about-tools" labelledBy="about-tools-title" tone="none" className="flex flex-col gap-6 md:gap-8">
      <SectionHeading id="about-tools-title">{text.title}</SectionHeading>

      <div data-reveal="text" className="flex flex-col gap-4 md:gap-6">
        {/* Контур фокусу — всередину: стрічка торкається країв екрана. -my-2 py-2 — щоб він не лягав на рамку груп. */}
        <ul
          id={listId}
          ref={listRef}
          role="list"
          aria-label={text.listLabel}
          tabIndex={scrollable ? 0 : undefined}
          className="tools-strip relative -mx-gutter-mobile -my-2 flex snap-x snap-mandatory scroll-px-gutter-mobile gap-3 overflow-x-auto overscroll-x-contain px-gutter-mobile py-2 scrollbar-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent md:-mx-gutter-tablet md:scroll-px-gutter-tablet md:gap-6 md:px-gutter-tablet lg:m-0 lg:grid lg:grid-cols-3 lg:gap-4 lg:overflow-visible lg:p-0 xl:gap-6"
        >
          {text.groups.map((group, groupIndex) => (
            <li
              key={group.title}
              className="flex w-7/8 shrink-0 snap-start flex-col gap-4 rounded-card border border-line bg-tint-cream p-4 md:w-80 lg:w-auto xl:p-6"
            >
              <h3 className="text-lead font-semibold text-ink">{keepHyphens(group.title)}</h3>
              <ul role="list" className="flex flex-col gap-2">
                {group.tools.map((tool, toolIndex) => (
                  <li key={tool.name} className="flex items-center gap-3 rounded-field bg-surface p-3 xl:px-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-field bg-tint-cream text-ink">
                      <Icon src={icons[groupIndex][toolIndex].src} size={20} />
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
          prevLabel={text.previous}
          nextLabel={text.next}
          groupLabel={text.controls}
          className="tools-controls lg:hidden"
        />

        <p className="text-body text-pretty text-ink-muted">
          {text.also}
        </p>
      </div>
    </Section>
  );
}
