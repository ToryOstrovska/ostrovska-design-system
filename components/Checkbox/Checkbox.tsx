"use client";

import { useId, type InputHTMLAttributes, type ReactNode } from "react";
import iconCheck from "@/assets/icon-check.svg";
import { FieldError } from "../FormField/FieldError";
import "./Checkbox.css";

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "children"> {
  /** Текст біля галочки, `<label>`: клік по ньому теж перемикає. Посилання став у `note`, не всередину. */
  label: ReactNode;
  /** Посилання чи примітка під текстом, поза `<label>`: клік не перемикає галочку. Помилка стоїть нижче. */
  note?: ReactNode;
  /** Стан помилки: межа `danger`, під текстом (і під `note`) — помилка. */
  error?: boolean;
  errorMessage?: string;
  /** Класи на обгортку. */
  className?: string;
}

const box =
  "checkbox-box col-start-1 row-start-1 size-6 cursor-pointer appearance-none border-2 bg-surface transition-fade " +
  "checked:border-action checked:bg-action " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent " +
  "disabled:cursor-not-allowed disabled:border-dashed disabled:border-ink-muted disabled:bg-canvas";

/**
 * Галочка з підписом. Справжній `<input type="checkbox">`: пробіл перемикає, читач екрана чує стан.
 * Зона натискання — увесь рядок із текстом, від 44 px.
 */
export function Checkbox({ label, note, id, error = false, errorMessage, disabled = false, className, ...rest }: CheckboxProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const errorId = `${fieldId}-error`;
  const showError = error && !disabled;
  const message = showError ? errorMessage : undefined;

  return (
    <div data-field className={["flex scroll-my-4 flex-col gap-2", className].filter(Boolean).join(" ")}>
      <div className="flex min-h-11 items-start">
        <span className="grid shrink-0">
          <input
            {...rest}
            id={fieldId}
            type="checkbox"
            disabled={disabled}
            aria-invalid={showError || undefined}
            aria-describedby={message ? errorId : undefined}
            className={`peer ${box} ${showError ? "border-danger" : "border-ink-muted enabled:hover:border-ink"}`}
          />
          <svg
            viewBox="0 0 16 16"
            aria-hidden="true"
            className="pointer-events-none invisible col-start-1 row-start-1 size-4 self-center justify-self-center text-canvas peer-checked:visible peer-disabled:text-ink-muted"
          >
            <use href={`${iconCheck.src}#icon`} />
          </svg>
        </span>
        <label
          htmlFor={fieldId}
          className={`min-h-11 pl-3 text-body text-pretty ${disabled ? "cursor-not-allowed text-ink-muted" : "cursor-pointer text-ink"}`}
        >
          {label}
        </label>
      </div>
      {/* Під текстом, а не під галочкою: 24 px квадрат + 12 px проміжок. */}
      {note ? <div className="flex pl-9">{note}</div> : null}
      <FieldError id={errorId} message={message} />
    </div>
  );
}
