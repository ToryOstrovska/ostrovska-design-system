"use client";

import { useId, type MouseEvent, type Ref } from "react";

export interface ErrorSummaryItem {
  /** `id` поля з помилкою: посилання веде на `#id` і ставить фокус у поле. */
  fieldId: string;
  /** Текст помилки — той самий, що під полем. */
  message: string;
}

export interface ErrorSummaryProps {
  /** Заголовок зведення, наприклад «Перевірте форму». */
  title: string;
  /** Помилки в порядку полів форми. Без помилок зведення не рендериться. */
  errors: ErrorSummaryItem[];
  /** Рівень заголовка: 2 або 3 (за замовчуванням 3 — зведення стоїть усередині секції з `h2`). */
  headingLevel?: 2 | 3;
  /**
   * Ref на контейнер (`tabIndex={-1}`): після натискання кнопки форма ставить сюди фокус,
   * і читач екрана озвучує заголовок і список.
   */
  ref?: Ref<HTMLDivElement>;
  className?: string;
}

/** Клік по посиланню ставить фокус у поле (і прокручує до нього), а не лише змінює адресу. */
function focusField(event: MouseEvent<HTMLAnchorElement>, fieldId: string) {
  const field = document.getElementById(fieldId);
  if (!field) return;
  event.preventDefault();
  field.focus();
}

/**
 * Зведення помилок над формою (як GOV.UK Error summary): заголовок і посилання на кожне поле
 * з помилкою. Зʼявляється лише після натискання кнопки надсилання; фокус переходить на нього.
 * Межа 2 `danger`, фон `surface`, радіус `field`.
 */
export function ErrorSummary({ title, errors, headingLevel = 3, ref, className }: ErrorSummaryProps) {
  const titleId = useId();
  if (errors.length === 0) return null;

  const Heading = headingLevel === 2 ? "h2" : "h3";

  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="group"
      aria-labelledby={titleId}
      className={[
        "flex flex-col gap-2 rounded-field border-2 border-danger bg-surface px-6 py-4 text-danger",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <Heading id={titleId} className="text-body font-semibold">
        {title}
      </Heading>
      <ul className="flex flex-col gap-2">
        {errors.map(({ fieldId, message }) => (
          <li key={fieldId}>
            <a
              href={`#${fieldId}`}
              onClick={(event) => focusField(event, fieldId)}
              className={
                "text-small underline underline-fade decoration-1 hover:decoration-2 " +
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              }
            >
              {message}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
