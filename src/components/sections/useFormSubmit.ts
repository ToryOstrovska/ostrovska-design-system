import { useEffect, useRef, useState, type FormEvent } from "react";
import { focusField } from "@/lib/focus-field";
import { AGE_FIELD, hasErrors, type FormErrors, type FormSubmitResult } from "@/lib/form";

type FocusTarget = "summary" | "failure" | "success" | { fieldId: string };

export interface FormSubmitOptions<Field extends string> {
  /** Поля в порядку на сторінці: у цьому ж порядку йдуть рядки зведення помилок. */
  fields: readonly Field[];
  /** `id` поля на сторінці. */
  fieldId: (field: Field) => string;
  validate: (formData: FormData) => FormErrors<Field>;
  send: (formData: FormData) => Promise<FormSubmitResult<FormErrors<Field>>>;
}

/**
 * Надсилання форми, спільне для заявки (ContactForm) і відгуку (FeedbackForm): перевірка після натискання кнопки,
 * одна відправка на подвійне натискання, відповідь сервера й фокус. Одна помилка — фокус одразу в полі, зведення немає
 * (`summaryItems` порожній); дві й більше — зведення, фокус на ньому. Зведення, збій та успіх отримують фокус самі:
 * форма лише ставить на них `summaryRef`, `failureRef` і `successRef`.
 */
export function useFormSubmit<Field extends string, Success extends HTMLElement = HTMLDivElement>({
  fields,
  fieldId,
  validate,
  send,
}: FormSubmitOptions<Field>) {
  const [errors, setErrors] = useState<FormErrors<Field>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [focusRequest, setFocusRequest] = useState<{ target: FocusTarget; n: number } | null>(null);

  // Прапорець «вже надсилаємо»: ставиться синхронно, тож друге натискання до перемальовки не пройде.
  const sendingRef = useRef(false);
  const summaryRef = useRef<HTMLDivElement>(null);
  const failureRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<Success>(null);

  // Коли форма зʼявилась на сторінці: надто швидке надсилання сервер вважає ботом (isTooFast у lib/form.ts).
  const shownAtRef = useRef<number | null>(null);
  useEffect(() => {
    shownAtRef.current ??= performance.now();
  }, []);

  // Фокус ставимо після рендеру, коли зведення, повідомлення чи текст помилки вже в DOM.
  useEffect(() => {
    if (!focusRequest) return;
    if (typeof focusRequest.target === "object") {
      focusField(focusRequest.target.fieldId);
      return;
    }
    const refs = { summary: summaryRef, failure: failureRef, success: successRef };
    refs[focusRequest.target].current?.focus();
  }, [focusRequest]);

  function requestFocus(target: FocusTarget) {
    setFocusRequest((previous) => ({ target, n: (previous?.n ?? 0) + 1 }));
  }

  function showErrors(next: FormErrors<Field>) {
    setErrors(next);
    setStatus("idle");
    const failed = fields.filter((field) => next[field]);
    requestFocus(failed.length === 1 ? { fieldId: fieldId(failed[0]) } : "summary");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sendingRef.current) return;
    sendingRef.current = true;
    // Поля й пастку читаємо зараз: після await event.currentTarget уже порожній.
    // Пастку перевіряє лише сервер (lib/form-mail.ts): там вона пише рядок у лог Vercel,
    // тож якщо колись спрацює на людині, це буде видно.
    const formData = new FormData(event.currentTarget);
    if (shownAtRef.current !== null) {
      formData.set(AGE_FIELD, String(Math.round(performance.now() - shownAtRef.current)));
    }

    const nextErrors = validate(formData);
    if (hasErrors(nextErrors)) {
      sendingRef.current = false;
      showErrors(nextErrors);
      return;
    }

    setErrors({});
    setStatus("sending");
    let result: FormSubmitResult<FormErrors<Field>>;
    try {
      result = await send(formData);
    } catch {
      // Мережа впала або сервер не відповів — це теж збій.
      result = { ok: false, reason: "failed" };
    }
    sendingRef.current = false;

    // Сервер повторив перевірки й знайшов помилки: показуємо їх так само, як клієнтські.
    if (!result.ok && result.reason === "invalid") {
      showErrors(result.errors);
      return;
    }

    setStatus(result.ok ? "success" : "error");
    requestFocus(result.ok ? "success" : "failure");
  }

  const items = fields.filter((field) => errors[field]).map((field) => ({ fieldId: fieldId(field), message: errors[field] as string }));
  /** Рядки зведення помилок. Єдину помилку показує лише саме поле. */
  const summaryItems = items.length > 1 ? items : [];

  return { errors, summaryItems, status, handleSubmit, summaryRef, failureRef, successRef };
}
