"use client";

import { useId, type ReactNode, type Ref } from "react";

export type FormMessageTone = "success" | "error";

export interface FormMessageProps {
  /** `success` — заявку надіслано (стоїть замість форми), `error` — збій (стоїть над формою). */
  tone: FormMessageTone;
  /** Заголовок: що сталося. */
  title: string;
  /** Текст: що далі (і посилання, якщо потрібне). */
  children: ReactNode;
  /** Рівень заголовка: 2 або 3 (за замовчуванням 3). */
  headingLevel?: 2 | 3;
  /** Ref на контейнер (`tabIndex={-1}`): форма ставить сюди фокус, коли повідомлення зʼявляється. */
  ref?: Ref<HTMLDivElement>;
  className?: string;
}

// Успіх — картка: межа 1 line, радіус card, заголовок font-display.
// Збій — як зведення помилок: межа 2 danger, радіус field, заголовок danger.
const tones: Record<FormMessageTone, { box: string; title: string; body: string }> = {
  success: {
    box: "gap-3 rounded-card border border-line p-8",
    title: "font-display text-heading text-ink",
    body: "text-body text-ink-muted",
  },
  error: {
    box: "gap-2 rounded-field border-2 border-danger px-6 py-4",
    title: "text-body font-semibold text-danger",
    body: "text-small text-ink",
  },
};

/**
 * Повідомлення форми після надсилання: успіх або збій. Отримує фокус (`tabIndex={-1}`),
 * тож читач екрана одразу озвучує, що сталося. Будується лише з токенів `@theme`.
 */
export function FormMessage({ tone, title, children, headingLevel = 3, ref, className }: FormMessageProps) {
  const titleId = useId();
  const style = tones[tone];
  const Heading = headingLevel === 2 ? "h2" : "h3";

  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="group"
      aria-labelledby={titleId}
      className={[
        "flex flex-col bg-surface",
        style.box,
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <Heading id={titleId} className={style.title}>
        {title}
      </Heading>
      <div className={["flex flex-col gap-3", style.body].join(" ")}>{children}</div>
    </div>
  );
}
