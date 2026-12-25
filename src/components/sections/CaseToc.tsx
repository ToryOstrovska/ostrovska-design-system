"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Accordion } from "@/components/Accordion/Accordion";
import sticker from "@/src/assets/fox-sticker-interezant.png";
import "./CaseToc.css";

export interface CaseTocProps {
  /** Розділи кейсу: якір і назва. */
  items: { id: string; title: string }[];
}

/** Розділ, який зараз читають: перетинає лінію на 30 % висоти екрана. Між розділами лишається попередній. */
function useActiveSection(items: CaseTocProps["items"]) {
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

function TocLinks({ items, active, onSelect }: CaseTocProps & { active?: string; onSelect?: () => void }) {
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
              className={`group flex items-center gap-2 rounded-field py-2 text-body transition-fade hover:text-ink focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent ${
                isActive ? "font-semibold text-ink" : "text-ink-muted"
              }`}
            >
              <span
                aria-hidden="true"
                className={`size-2 shrink-0 rounded-control ${isActive ? "bg-accent" : "bg-line"}`}
              />
              <span className="min-w-0 decoration-2 underline-offset-4 group-hover:underline">{title}</span>
            </a>
          </li>
        );
      })}
    </ol>
  );
}

/** «9 розділів», «2 розділи», «1 розділ». */
const plural = new Intl.PluralRules("uk");
const sectionsLabel = (count: number) =>
  `${count} ${{ one: "розділ", few: "розділи" }[plural.select(count) as "one" | "few"] ?? "розділів"}`;

/**
 * Зміст кейсу. До `lg` — згорнутий рядок над текстом, після вибору розділу згортається.
 * З `lg` — липка колонка зліва з активним розділом, написом і стікером.
 */
export function CaseToc({ items }: CaseTocProps) {
  const active = useActiveSection(items);

  return (
    <>
      <nav aria-label="Зміст кейсу" className="lg:hidden">
        <Accordion title={`Зміст · ${sectionsLabel(items.length)}`}>
          {(close) => <TocLinks items={items} active={active} onSelect={close} />}
        </Accordion>
      </nav>

      <div className="hidden h-full lg:block">
        <div className="case-toc flex flex-col gap-3">
          <nav aria-label="Зміст кейсу">
            <p aria-hidden="true" className="pb-3 font-hand text-heading font-bold">
              зміст
            </p>
            <TocLinks items={items} active={active} />
          </nav>
          <p className="pt-6 font-hand text-hand text-accent">
            гортайте,
            <br />
            тут недовго :)
          </p>
          <Image src={sticker} alt="" sizes="150px" className="case-toc-sticker w-37.5" />
        </div>
      </div>
    </>
  );
}
