"use client";

import { useId, type InputHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { useText } from "@/i18n/client";
import { FieldError } from "./FieldError";

interface FormFieldCommonProps {
  /** Підпис поля. Завжди стоїть над полем і звʼязаний з ним через `<label for>`. Обовʼязковий. */
  label: string;
  /**
   * `id` поля. На нього ведуть `<label for>`, `aria-describedby` і посилання зі зведення помилок
   * (`href="#id"`). Якщо не передано, створюється автоматично.
   */
  id?: string;
  /**
   * Стан помилки: межа поля `danger`, під полем іконка й текст помилки,
   * на полі `aria-invalid="true"` і `aria-describedby` на текст помилки.
   */
  error?: boolean;
  /** Текст помилки під полем. Показується лише разом з `error`. Пиши, що виправити: «Введіть імʼя». */
  errorMessage?: string;
  /** Рядок-підказка під полем («до 2000 символів»). Поки в полі помилка, замість підказки — текст помилки. */
  hint?: string;
  /** Лічильник символів праворуч під полем: «120 / 3500». Видно й разом із помилкою; понад `max` — колір `danger`. */
  counter?: { value: number; max: number };
  /** Вимикає поле (атрибут `disabled`): у поле не можна ввести текст і перейти клавішею Tab. */
  disabled?: boolean;
  /**
   * Багаторядкове поле забирає вільну висоту батька (батько — flex-колонка із заданою висотою):
   * обгортка й `<textarea>` ростуть, `min-h-35` лишається мінімумом. Для однорядкового поля не діє.
   */
  grow?: boolean;
  /** Класи на обгортку (підпис + поле + підказка або помилка). */
  className?: string;
}

/** Однорядкове поле `<input>`. */
export type FormFieldInputProps = FormFieldCommonProps &
  Omit<InputHTMLAttributes<HTMLInputElement>, keyof FormFieldCommonProps> & {
    multiline?: false;
  };

/** Багаторядкове поле `<textarea>`: той самий вигляд і стани, висота від 140 px. */
export type FormFieldTextareaProps = FormFieldCommonProps &
  Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, keyof FormFieldCommonProps> & {
    multiline: true;
  };

export type FormFieldProps = FormFieldInputProps | FormFieldTextareaProps;

// Межа 2, фон surface, межа ink-muted (контраст не менше 3:1). Hover без нових токенів:
// межа темнішає до ink, як у другорядної кнопки. Фокус: контур accent 2 з відступом 2.
const base =
  "w-full rounded-field border-2 bg-surface px-4 py-3 font-sans text-body text-ink " +
  "placeholder:text-ink-muted transition-fade " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

// Радіус обох полів — field 12 (radius/field в UI-Kit).
// Висота textarea 140 (min-h-35), як у макеті; тягнути можна лише вниз.
const textareaShape = "min-h-35 resize-y";

const normalStyle = "border-ink-muted hover:border-ink";
const errorStyle = "border-danger";
const disabledStyle = "border-dashed border-ink-muted bg-canvas text-ink-muted cursor-not-allowed";

/**
 * Поле форми з підписом над ним: однорядкове (`<input>`) або багаторядкове (`multiline`, `<textarea>`).
 * Стани default, hover, focus, заповнене, помилка й disabled; рядок-підказка під полем.
 * Будується лише з токенів `@theme`.
 */
export function FormField(props: FormFieldProps) {
  const text = useText("common").field;
  const autoId = useId();
  const {
    label,
    id,
    error = false,
    errorMessage,
    hint,
    counter,
    disabled = false,
    className,
    grow,
    multiline,
    "aria-describedby": describedBy,
    ...rest
  } = props;

  const fieldId = id ?? autoId;
  const errorId = `${fieldId}-error`;
  const hintId = `${fieldId}-hint`;
  const counterId = `${fieldId}-counter`;
  const showError = error && !disabled;
  const hasMessage = showError && Boolean(errorMessage);
  // Підказку показуємо, лише поки в полі немає тексту помилки.
  const showHint = Boolean(hint) && !hasMessage;

  const fieldProps = {
    id: fieldId,
    disabled,
    "aria-invalid": showError || undefined,
    "aria-describedby":
      [describedBy, hasMessage ? errorId : null, showHint ? hintId : null, counter ? counterId : null].filter(Boolean).join(" ") || undefined,
    className: [base, multiline ? textareaShape : null, multiline && grow ? "flex-1" : null, disabled ? disabledStyle : showError ? errorStyle : normalStyle]
      .filter(Boolean)
      .join(" "),
  };

  const messages = (
    <>
      {showHint ? (
        <p id={hintId} className="text-small text-ink-muted">
          {hint}
        </p>
      ) : null}
      <FieldError id={errorId} message={hasMessage ? errorMessage : undefined} />
    </>
  );

  return (
    <div data-field className={["flex scroll-my-4 flex-col gap-2", multiline && grow ? "flex-1" : null, className].filter(Boolean).join(" ")}>
      <label htmlFor={fieldId} className={["text-small font-medium", disabled ? "text-ink-muted" : "text-ink"].join(" ")}>
        {label}
      </label>

      {multiline ? (
        <textarea {...(rest as Omit<FormFieldTextareaProps, keyof FormFieldCommonProps | "multiline">)} {...fieldProps} />
      ) : (
        <input
          type="text"
          {...(rest as Omit<FormFieldInputProps, keyof FormFieldCommonProps | "multiline">)}
          {...fieldProps}
        />
      )}

      {counter ? (
        <div className="flex items-start justify-between gap-4">
          <div>{messages}</div>
          <p id={counterId} className={`shrink-0 text-small ${counter.value > counter.max ? "text-danger" : "text-ink-muted"}`}>
            <span className="sr-only">{text.characters}</span>
            {counter.value} / {counter.max}
          </p>
        </div>
      ) : (
        messages
      )}
    </div>
  );
}
