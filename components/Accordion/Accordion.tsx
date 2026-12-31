"use client";

import { useId, useState, type ReactNode } from "react";
import chevronDown from "@/assets/icon-chevron-down.svg";
import "./Accordion.css";

export interface AccordionProps {
  /** Заголовок: видно завжди, він же — кнопка. */
  title: string;
  /** Показати розгорнутим одразу. */
  defaultOpen?: boolean;
  /** Стан веде батьківський компонент, разом з `onOpenChange` (/play: правила відкриває ще й кнопка «?»). Без нього – сам блок. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Рівень заголовка довкола кнопки. Без значення кнопка стоїть без заголовка (зміст кейсу). */
  headingLevel?: 2 | 3 | 4;
  /**
   * `card` — окремий блок із рамкою. `row` — рядок спільної картки (кілька пунктів разом):
   * без власної рамки й тла, а без JavaScript і для друку вміст видно завжди.
   */
  variant?: "card" | "row";
  /** Згорнутий вміст. Функція отримує `close`: зміст згортається після вибору розділу. */
  children: ReactNode | ((close: () => void) => ReactNode);
  className?: string;
}

/**
 * Згорнутий блок: кнопка з `aria-expanded` і панель під нею. Працює з клавіатури (Tab, Enter, пробіл).
 * Стрілка — декор: стан скрінрідеру каже `aria-expanded`. Кути підкладки й перший рядок вмісту — Accordion.css.
 */
export function Accordion({
  title,
  defaultOpen = false,
  open: openProp,
  onOpenChange,
  headingLevel,
  variant = "card",
  children,
  className = "",
}: AccordionProps) {
  const [ownOpen, setOwnOpen] = useState(defaultOpen);
  const open = openProp ?? ownOpen;
  const setOpen = (next: boolean) => {
    setOwnOpen(next);
    onOpenChange?.(next);
  };
  const panelId = useId();
  const row = variant === "row";
  const Heading = headingLevel ? (`h${headingLevel}` as const) : "div";

  return (
    <div className={`text-ink ${row ? "" : "rounded-field border border-line bg-surface"} ${className}`}>
      <Heading>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen(!open)}
          className={`flex w-full cursor-pointer items-center gap-3 text-left text-body font-semibold transition-fade hover:bg-ink/5 active:bg-ink/10 focus-visible:outline-2 focus-visible:outline-accent ${
            // У спільній картці контур фокусу — всередину й з її радіусом: інакше кути картки його зрізають.
            row ? "px-6 py-4 focus-visible:rounded-card focus-visible:-outline-offset-2" : "accordion-button px-4 py-3 focus-visible:outline-offset-2 md:px-6 md:py-4"
          }`}
        >
          <span className="min-w-0 flex-1 text-balance">{title}</span>
          <svg viewBox="0 0 18 18" aria-hidden="true" className={`size-5 shrink-0 ${open ? "rotate-180" : ""}`}>
            <use href={`${chevronDown.src}#icon`} />
          </svg>
        </button>
      </Heading>
      <div
        id={panelId}
        // Рядок ховає CSS, а не `hidden`: Tailwind ставить йому `display: none !important`, а без JavaScript і для друку текст потрібен.
        hidden={row ? undefined : !open}
        data-closed={(row && !open) || undefined}
        className={`accordion-panel ${row ? "accordion-row-panel px-6 pb-6" : "px-4 pt-2 pb-4 md:px-6 md:pb-6"}`}
      >
        {typeof children === "function" ? children(() => setOpen(false)) : children}
      </div>
    </div>
  );
}
