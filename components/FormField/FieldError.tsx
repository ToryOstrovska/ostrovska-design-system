"use client";

import { useText } from "@/i18n/client";

/** Іконка помилки: коло зі знаком оклику. Колір береться з тексту (`currentColor`). */
function ErrorIcon() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 16 16"
      className="size-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    >
      <circle cx="8" cy="8" r="6.75" />
      <path d="M8 4.5v4" />
      <circle cx="8" cy="11.25" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  );
}

/**
 * Рядок помилки під полем, спільний для FormField, RadioChips і Checkbox.
 * Контейнер завжди в DOM: так aria-live оголошує помилку, коли вона зʼявляється.
 * Префікс «Помилка: » чує лише читач екрана (як у GOV.UK Error message).
 */
export function FieldError({ id, message }: { id: string; message?: string }) {
  const text = useText("common").field;
  return (
    <p id={id} aria-live="polite" className="text-small text-danger empty:hidden">
      {message ? (
        <span className="flex items-center gap-2">
          <ErrorIcon />
          <span>
            <span className="sr-only">{text.error}</span>
            {message}
          </span>
        </span>
      ) : null}
    </p>
  );
}
