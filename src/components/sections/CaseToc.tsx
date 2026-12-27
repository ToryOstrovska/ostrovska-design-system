"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import arrowUp from "@/assets/icon-arrow-up.svg";
import { Accordion } from "@/components/Accordion/Accordion";
import { focusPageTop } from "@/components/BackToTop/TopLink";
import { useText } from "@/i18n/client";
import sticker from "@/src/assets/fox-sticker-interezant.png";
import "./CaseToc.css";

export interface CaseTocProps {
  /** Розділи кейсу: якір і назва. */
  items: { id: string; title: string }[];
}

/** Розділ, який зараз читають: перетинає лінію на 30 % висоти екрана. Між розділами лишається попередній. */
export function useActiveSection(items: CaseTocProps["items"]) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries.find((entry) => entry.isIntersecting);
        if (current) setActive(current.target.id);
      },
      { rootMargin: "-30% 0px -70% 0px" },
    );
    for (const { id } of items) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [items]);

  return active;
}

const linkClass =
  "group flex min-h-11 items-center gap-2 rounded-field py-2 text-body transition-fade hover:text-ink focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent lg:min-h-8 lg:py-1";

/** «Нагору» у змісті: під списком з `lg` і першим рядком панелі до `lg`. */
export function TocTopLink({ onSelect }: { onSelect?: () => void }) {
  const { toTop } = useText("common");

  function onClick() {
    onSelect?.();
    focusPageTop();
  }

  return (
    <a href="#top" onClick={onClick} className={`${linkClass} text-ink-muted`}>
      <svg viewBox="0 0 20 20" aria-hidden="true" className="-mx-1 size-4 shrink-0">
        <use href={`${arrowUp.src}#icon`} />
      </svg>
      <span className="decoration-2 underline-offset-4 underline-reveal group-hover:decoration-current">{toTop}</span>
    </a>
  );
}

export function TocLinks({ items, active, onSelect }: CaseTocProps & { active?: string; onSelect?: () => void }) {
  return (
    <ol className="flex flex-col">
      {items.map(({ id, title }) => {
        const isActive = id === active;
        return (
          <li key={id}>
            <a
              href={`#${id}`}
              onClick={onSelect}
              aria-current={isActive ? "true" : undefined}
              className={`${linkClass} ${
                isActive ? "font-semibold text-ink" : "text-ink-muted"
              }`}
            >
              <span
                aria-hidden="true"
                className={`size-2 shrink-0 rounded-control ${isActive ? "bg-accent" : "bg-line"}`}
              />
              <span className="min-w-0 decoration-2 underline-offset-4 underline-reveal group-hover:decoration-current">{title}</span>
            </a>
          </li>
        );
      })}
    </ol>
  );
}

/**
 * Зміст кейсу. До `lg` — згорнутий рядок над текстом, після вибору розділу згортається.
 * З `lg` — липка колонка зліва з активним розділом, посиланням «Нагору», написом і стікером.
 * Рядок зник з екрана — зміст під рукою тримає `CaseTocButton` (шукає його за `data-toc`).
 */
export function CaseToc({ items }: CaseTocProps) {
  const text = useText("work").toc;
  const active = useActiveSection(items);

  return (
    <>
      <nav data-toc="row" aria-label={text.label} className="lg:hidden">
        <Accordion title={text.summary(items.length)}>
          {(close) => <TocLinks items={items} active={active} onSelect={close} />}
        </Accordion>
      </nav>

      <div className="hidden h-full lg:block">
        <div data-toc="column" className="case-toc flex flex-col gap-3">
          <nav aria-label={text.label} className="shrink-0">
            <p aria-hidden="true" className="pb-3 font-hand text-heading font-bold">
              {text.heading}
            </p>
            <TocLinks items={items} active={active} />
            <TocTopLink />
          </nav>
          <p className="shrink-0 pt-3 font-hand text-hand text-accent">
            {text.note[0]}
            <br />
            {text.note[1]}
          </p>
          <div className="case-toc-sticker">
            <Image src={sticker} alt="" sizes="150px" />
          </div>
        </div>
      </div>
    </>
  );
}
