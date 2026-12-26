"use client";

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { Button } from "@/components/Button/Button";
import { ErrorSummary } from "@/components/ErrorSummary/ErrorSummary";
import { FormField } from "@/components/FormField/FormField";
import { FormMessage } from "@/components/FormMessage/FormMessage";
import iconArrow from "@/assets/icon-arrow-up-right.svg";
import "@/components/Button/Arrow.css";
import {
  CONTACT_FIELDS,
  MESSAGE_MAX_LENGTH,
  TRAP_AUTOCOMPLETE,
  TRAP_FIELD,
  hasErrors,
  validateContact,
  type ContactErrors,
  type ContactSubmitResult,
  type ContactValues,
} from "@/lib/contact-form";
import { sendContact } from "@/lib/send-contact";

/** Тексти форми — з docs/homepage.md, розділ «Тексти форми» (звертання «ви»). */
const TEXT = {
  lead: "Опишіть задачу і терміни. Шукаєте дизайнерку в команду – теж пишіть сюди, резюме надішлю у відповідь.",
  labels: { name: "Ім’я", email: "Ваша пошта", message: "Повідомлення" },
  placeholders: {
    name: "Як до вас звертатися",
    email: "name@company.com",
    message: "Що за продукт, що треба зробити, терміни…",
  },
  messageHint: `до ${MESSAGE_MAX_LENGTH} символів`,
  submit: "Надіслати заявку",
  sending: "Надсилаю…",
  replyTime: "Відповім протягом двох робочих днів.",
  privacy: "Дані з форми використаю лише для відповіді. Не любите форми? Пишіть на",
  summaryTitle: "Перевірте форму",
  successTitle: "Дякую, заявку отримала",
  successText: "Відповім на вашу пошту протягом двох робочих днів.",
  successLink: "Поки чекаєте – мої кейси на Behance",
  failureTitle: "Заявка не надіслалась",
  failureBefore: "Спробуйте ще раз або напишіть мені на",
  failureAfter: ". Усе введене лишилось у формі.",
} as const;

const EMAIL = "viktoriiaostrovskade@gmail.com";
const BEHANCE = "https://www.behance.net/viktoriiaostrovska";

/** id полів: на них ведуть label for, aria-describedby і посилання зі зведення помилок. */
const FIELD_IDS = { name: "contact-name", email: "contact-email", message: "contact-message" } as const;

const linkStyle =
  "underline underline-fade decoration-1 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

type Status = "idle" | "sending" | "success" | "error";
type FocusTarget = "summary" | "failure" | "success";

export interface ContactFormProps {
  /**
   * Імітувати збій сервера без запиту (історія «Збій» у Storybook).
   * На сторінці не передається.
   */
  simulateFailure?: boolean;
  /** Початкові значення полів (історії Storybook: заповнена форма). На сторінці не передається. */
  defaultValues?: Partial<ContactValues>;
  /**
   * З lg картка забирає всю висоту батька, а поле «Повідомлення» росте на зайве місце.
   * Лише для /contact (форма на висоту лівої колонки); на головній не передається.
   */
  fill?: boolean;
}

function MailLink() {
  return (
    <a href={`mailto:${EMAIL}`} className={linkStyle}>
      {EMAIL}
    </a>
  );
}

/**
 * Форма заявки секції contact. Перевірки — lib/contact-form.ts (той самий код повторить сервер),
 * надсилання — lib/send-contact.ts → серверна функція lib/contact-action.ts (лист через Resend). Помилки лише після натискання кнопки: зведення
 * над формою (фокус на нього) і текст біля кожного поля. Введене не стирається ніколи.
 */
export function ContactForm({ simulateFailure = false, defaultValues, fill = false }: ContactFormProps) {
  const [values, setValues] = useState<ContactValues>({ name: "", email: "", message: "", ...defaultValues });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [focusRequest, setFocusRequest] = useState<{ target: FocusTarget; n: number } | null>(null);

  // Прапорець «вже надсилаємо»: ставиться синхронно, тож друге натискання до перемальовки не пройде.
  const sendingRef = useRef(false);
  const summaryRef = useRef<HTMLDivElement>(null);
  const failureRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  // Фокус ставимо після рендеру, коли зведення чи повідомлення вже в DOM.
  useEffect(() => {
    if (!focusRequest) return;
    const refs = { summary: summaryRef, failure: failureRef, success: successRef };
    refs[focusRequest.target].current?.focus();
  }, [focusRequest]);

  function requestFocus(target: FocusTarget) {
    setFocusRequest((previous) => ({ target, n: (previous?.n ?? 0) + 1 }));
  }

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = event.target;
    setValues((previous) => ({ ...previous, [name]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sendingRef.current) return;
    sendingRef.current = true;
    // Поля й пастку читаємо зараз: після await event.currentTarget уже порожній.
    // Пастку перевіряє лише сервер (submitContact): там вона пише рядок у лог Vercel,
    // тож якщо колись спрацює на людині, це буде видно.
    const formData = new FormData(event.currentTarget);

    const nextErrors = validateContact(values);
    setErrors(nextErrors);
    if (hasErrors(nextErrors)) {
      sendingRef.current = false;
      setStatus("idle");
      requestFocus("summary");
      return;
    }

    setStatus("sending");
    let result: ContactSubmitResult;
    try {
      result = await sendContact(formData, { simulateFailure });
    } catch {
      // Мережа впала або сервер не відповів — це теж збій.
      result = { ok: false, reason: "failed" };
    }
    sendingRef.current = false;

    // Сервер повторив перевірки й знайшов помилки: показуємо їх так само, як клієнтські.
    if (!result.ok && result.reason === "invalid") {
      setErrors(result.errors);
      setStatus("idle");
      requestFocus("summary");
      return;
    }

    setStatus(result.ok ? "success" : "error");
    requestFocus(result.ok ? "success" : "failure");
  }

  const summaryItems = CONTACT_FIELDS.filter((field) => errors[field]).map((field) => ({
    fieldId: FIELD_IDS[field],
    message: errors[field] as string,
  }));

  const card = `flex flex-col gap-6 rounded-card border border-line bg-surface p-6 md:p-8${fill ? " lg:flex-1" : ""}`;

  if (status === "success") {
    return (
      <div className={card}>
        <FormMessage ref={successRef} tone="success" title={TEXT.successTitle}>
          <p>{TEXT.successText}</p>
          <p>
            <a
              href={BEHANCE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-small font-semibold text-accent decoration-2 underline-offset-4 underline-reveal hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {TEXT.successLink}
              <svg viewBox="0 0 16 16" className="arrow-nudge size-4 shrink-0" aria-hidden="true">
                <use href={`${iconArrow.src}#icon`} />
              </svg>
              <span className="sr-only"> (відкривається в новій вкладці)</span>
            </a>
          </p>
        </FormMessage>
      </div>
    );
  }

  return (
    <div className={card}>
      <p className="text-body text-ink-muted">{TEXT.lead}</p>

      {status === "error" ? (
        <FormMessage ref={failureRef} tone="error" title={TEXT.failureTitle}>
          <p>
            {TEXT.failureBefore} <MailLink />
            {TEXT.failureAfter}
          </p>
        </FormMessage>
      ) : null}

      <ErrorSummary ref={summaryRef} title={TEXT.summaryTitle} errors={summaryItems} />

      <form noValidate onSubmit={handleSubmit} className={`flex flex-col gap-6${fill ? " lg:flex-1" : ""}`}>
        <div className="grid gap-6 md:grid-cols-2 md:gap-4">
          <FormField
            id={FIELD_IDS.name}
            name="name"
            label={TEXT.labels.name}
            placeholder={TEXT.placeholders.name}
            autoComplete="name"
            value={values.name}
            onChange={handleChange}
            error={Boolean(errors.name)}
            errorMessage={errors.name}
          />
          <FormField
            id={FIELD_IDS.email}
            name="email"
            type="email"
            inputMode="email"
            label={TEXT.labels.email}
            placeholder={TEXT.placeholders.email}
            autoComplete="email"
            spellCheck={false}
            value={values.email}
            onChange={handleChange}
            error={Boolean(errors.email)}
            errorMessage={errors.email}
          />
        </div>

        <FormField
          multiline
          grow={fill}
          id={FIELD_IDS.message}
          name="message"
          label={TEXT.labels.message}
          placeholder={TEXT.placeholders.message}
          autoComplete="off"
          rows={4}
          hint={TEXT.messageHint}
          value={values.message}
          onChange={handleChange}
          error={Boolean(errors.message)}
          errorMessage={errors.message}
        />

        {/*
          Пастка для ботів: людина її не бачить і не потрапляє в неї клавішею Tab.
          inert — поле не фокусується, а Chrome автозаповнює лише поля, які можна сфокусувати;
          autocomplete — нерозпізнане значення, тип поля Chrome не вгадує. Підпис без слів
          «сайт», «компанія», «адреса» тощо. Бот, що читає HTML, поле однаково бачить і заповнює.
        */}
        <div aria-hidden="true" inert className="sr-only">
          <label htmlFor="fox-snack">Залиште порожнім</label>
          <input
            id="fox-snack"
            type="text"
            name={TRAP_FIELD}
            tabIndex={-1}
            autoComplete={TRAP_AUTOCOMPLETE}
            defaultValue=""
          />
        </div>

        <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-6">
          <Button
            type="submit"
            loading={status === "sending"}
            loadingText={TEXT.sending}
            className="w-full md:w-auto"
          >
            {TEXT.submit}
          </Button>
          <p className="text-small text-ink-muted">{TEXT.replyTime}</p>
        </div>

        <p className="text-caption text-ink-muted">
          {TEXT.privacy} <MailLink />
        </p>
      </form>
    </div>
  );
}
