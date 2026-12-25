"use client";

import { useId, useState, type ReactNode } from "react";

export interface AccordionProps {
  /** Заголовок: видно завжди, він же — кнопка. */
  title: string;
  /** Показати розгорнутим одразу. */
  defaultOpen?: boolean;
  /** Рівень заголовка довкола кнопки. Без значення кнопка стоїть без заголовка (зміст кейсу). */
  headingLevel?: 3 | 4;
  /** Згорнутий вміст. Функція отримує `close`: зміст згортається після вибору розділу. */
  children: ReactNode | ((close: () => void) => ReactNode);
  className?: string;
}

/**
 * Згорнутий блок: кнопка з `aria-expanded` і панель під нею. Працює з клавіатури (Tab, Enter, пробіл).
 * Плюс і мінус — декор: стан скрінрідеру каже `aria-expanded`.
 */
export function Accordion({ title, defaultOpen = false, headingLevel, children, className = "" }: AccordionProps) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();
  const Heading = headingLevel ? (`h${headingLevel}` as const) : "div";

  return (
    <div className={`rounded-field border border-line bg-surface text-ink ${className}`}>
      <Heading>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen(!open)}
          className="flex w-full items-center gap-3 rounded-field px-4 py-3 text-left text-body font-semibold transition-fade hover:bg-ink/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:px-6 md:py-4"
        >
          <span className="min-w-0 flex-1 text-balance">{title}</span>
          <span aria-hidden="true" className="w-4 shrink-0 text-center text-heading font-normal text-accent">
            {open ? "–" : "+"}
          </span>
        </button>
      </Heading>
      <div id={panelId} hidden={!open} className="px-4 pt-2 pb-4 md:px-6 md:pb-6">
        {typeof children === "function" ? children(() => setOpen(false)) : children}
      </div>
    </div>
  );
}
