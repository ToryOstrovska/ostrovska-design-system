"use client";

import { useId, type Ref } from "react";
import iconArrow from "@/assets/icon-arrow-down.svg";
import { focusField } from "@/lib/focus-field";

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

/**
 * Зведення помилок над формою (як GOV.UK Error summary): заголовок і посилання на кожне поле
 * з помилкою. Зʼявляється лише після натискання кнопки надсилання; фокус переходить на нього.
 * Для двох і більше помилок: єдину форма показує лише біля поля (useFormSubmit).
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
              // Клік ставить фокус у поле (і прокручує до нього), а не лише змінює адресу.
              onClick={(event) => {
                if (focusField(fieldId)) event.preventDefault();
              }}
              className={
                "group inline-flex items-start gap-2 text-small " +
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              }
            >
              <svg viewBox="0 0 20 20" aria-hidden="true" className="mt-0.5 size-4 shrink-0">
                <use href={`${iconArrow.src}#icon`} />
              </svg>
              <span className="underline-reveal group-hover:decoration-current">{message}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
