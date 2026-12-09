"use client";

import { useId, type InputHTMLAttributes, type TextareaHTMLAttributes } from "react";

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
  /** Рядок-підказка під полем («до 1000 символів»). Поки в полі помилка, замість підказки — текст помилки. */
  hint?: string;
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
 * Поле форми з підписом над ним: однорядкове (`<input>`) або багаторядкове (`multiline`, `<textarea>`).
 * Стани default, hover, focus, заповнене, помилка й disabled; рядок-підказка під полем.
 * Будується лише з токенів `@theme`.
 */
export function FormField(props: FormFieldProps) {
  const autoId = useId();
  const {
    label,
    id,
    error = false,
    errorMessage,
    hint,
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
  const showError = error && !disabled;
  const hasMessage = showError && Boolean(errorMessage);
  // Підказку показуємо, лише поки в полі немає тексту помилки.
  const showHint = Boolean(hint) && !hasMessage;

  const fieldProps = {
    id: fieldId,
    disabled,
    "aria-invalid": showError || undefined,
    "aria-describedby":
      [describedBy, hasMessage ? errorId : null, showHint ? hintId : null].filter(Boolean).join(" ") || undefined,
    className: [base, multiline ? textareaShape : null, multiline && grow ? "flex-1" : null, disabled ? disabledStyle : showError ? errorStyle : normalStyle]
      .filter(Boolean)
      .join(" "),
  };

  return (
    <div className={["flex flex-col gap-2", multiline && grow ? "flex-1" : null, className].filter(Boolean).join(" ")}>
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

      {showHint ? (
        <p id={hintId} className="text-small text-ink-muted">
          {hint}
        </p>
      ) : null}

      {/* Контейнер завжди в DOM: так aria-live оголошує помилку, коли вона зʼявляється.
          Префікс «Помилка: » чує лише читач екрана (як у GOV.UK Error message). */}
      <p id={errorId} aria-live="polite" className="text-small text-danger empty:hidden">
        {hasMessage ? (
          <span className="flex items-center gap-2">
            <ErrorIcon />
            <span>
              <span className="sr-only">Помилка: </span>
              {errorMessage}
            </span>
          </span>
        ) : null}
      </p>
    </div>
  );
}
