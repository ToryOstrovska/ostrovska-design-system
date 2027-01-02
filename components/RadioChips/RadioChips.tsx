"use client";

import { useId } from "react";
import iconCheck from "@/assets/icon-check.svg";
import { FieldError } from "../FormField/FieldError";
import { chipShape } from "./chip";

export interface RadioChipsProps {
  /** Питання над чипами («Ми працювали разом як»), `<legend>` групи. */
  legend: string;
  /** `name` поля форми. */
  name: string;
  options: readonly { value: string; label: string }[];
  /** Вибране значення; порожній рядок — нічого не вибрано. */
  value: string;
  onChange: (value: string) => void;
  /** `id` першого варіанта: на нього веде посилання зі зведення помилок (`href="#id"`). */
  id?: string;
  /** Обовʼязковий вибір (`aria-required`). */
  required?: boolean;
  /** Стан помилки: межа чипів `danger`, під ними текст помилки. */
  error?: boolean;
  errorMessage?: string;
  /** Вимикає всю групу. */
  disabled?: boolean;
  className?: string;
}

const chip =
  `${chipShape} cursor-pointer ` +
  "has-checked:border-action has-checked:bg-action has-checked:text-canvas " +
  "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent " +
  "has-disabled:cursor-not-allowed has-disabled:border-dashed has-disabled:border-ink-muted has-disabled:bg-canvas has-disabled:text-ink-muted";

const normalStyle = "border-ink-muted bg-surface text-ink not-has-checked:not-has-disabled:hover:border-ink not-has-checked:not-has-disabled:hover:bg-ink/5";
const errorStyle = "border-danger bg-surface text-ink";

/**
 * Вибір одного варіанта чипами. Усередині справжні `<input type="radio">`, тож клавіатура звична:
 * Tab заходить у групу, стрілки перемикають варіант. Вибраний позначає ще й галочка, не лише колір.
 */
export function RadioChips({
  legend,
  name,
  options,
  value,
  onChange,
  id,
  required = false,
  error = false,
  errorMessage,
  disabled = false,
  className,
}: RadioChipsProps) {
  const autoId = useId();
  const firstId = id ?? autoId;
  const errorId = `${firstId}-error`;
  const showError = error && !disabled;
  const message = showError ? errorMessage : undefined;

  return (
    <fieldset
      data-field
      role="radiogroup"
      disabled={disabled}
      aria-required={required || undefined}
      aria-invalid={showError || undefined}
      aria-describedby={message ? errorId : undefined}
      className={["min-w-0 scroll-my-4", className].filter(Boolean).join(" ")}
    >
      <legend className={`mb-2 text-small font-medium ${disabled ? "text-ink-muted" : "text-ink"}`}>{legend}</legend>
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap gap-2">
          {options.map((option, i) => (
            <label key={option.value} className={`group ${chip} ${showError ? errorStyle : normalStyle}`}>
              <input
                type="radio"
                id={i === 0 ? firstId : undefined}
                name={name}
                value={option.value}
                checked={value === option.value}
                onChange={() => onChange(option.value)}
                // Фокус після помилки стає на перший варіант, а опис групи озвучують не всі читачі екрана.
                aria-describedby={i === 0 && message ? errorId : undefined}
                className="sr-only"
              />
              <svg viewBox="0 0 16 16" aria-hidden="true" className="hidden size-4 shrink-0 group-has-checked:block">
                <use href={`${iconCheck.src}#icon`} />
              </svg>
              {option.label}
            </label>
          ))}
        </div>
        <FieldError id={errorId} message={message} />
      </div>
    </fieldset>
  );
}
