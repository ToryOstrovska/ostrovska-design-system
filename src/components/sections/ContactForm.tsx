"use client";

import { useState, type ChangeEvent } from "react";
import { Button } from "@/components/Button/Button";
import { ErrorSummary } from "@/components/ErrorSummary/ErrorSummary";
import { FormField } from "@/components/FormField/FormField";
import { FormMessage } from "@/components/FormMessage/FormMessage";
import iconArrow from "@/assets/icon-arrow-up-right.svg";
import "@/components/Button/Arrow.css";
import {
  CONTACT_FIELDS,
  MESSAGE_MAX_LENGTH,
  readContactForm,
  validateContact,
  type ContactField,
  type ContactValues,
} from "@/lib/contact-form";
import { sendContact } from "@/lib/send-contact";
import { FormFailure, formCard, formText, MailLink, NoScriptNote, PrivacyLink, TrapField } from "./FormParts";
import { useFormSubmit } from "./useFormSubmit";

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
  replyTime: "Відповім протягом двох робочих днів.",
  privacy: "Дані з форми використаю лише для відповіді. Не любите форми? Пишіть на",
  successTitle: "Дякую, заявку отримала",
  successText: "Відповім на вашу пошту протягом двох робочих днів.",
  successLink: "Поки чекаєте – мої кейси на Behance",
  failureTitle: "Заявка не надіслалась",
} as const;

const BEHANCE = "https://www.behance.net/viktoriiaostrovska";

/** id полів: на них ведуть label for, aria-describedby і посилання зі зведення помилок. */
const FIELD_IDS = { name: "contact-name", email: "contact-email", message: "contact-message" } as const;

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

/**
 * Форма заявки секції contact. Перевірки — lib/contact-form.ts (той самий код повторить сервер), стани й фокус — useFormSubmit,
 * надсилання — lib/send-contact.ts → серверна функція lib/contact-action.ts (лист через Resend). Помилки лише після натискання кнопки: зведення
 * над формою (фокус на нього) і текст біля кожного поля. Введене не стирається ніколи.
 */
export function ContactForm({ simulateFailure = false, defaultValues, fill = false }: ContactFormProps) {
  const [values, setValues] = useState<ContactValues>({ name: "", email: "", message: "", ...defaultValues });
  const { errors, status, handleSubmit, summaryRef, failureRef, successRef } = useFormSubmit<ContactField>({
    validate: (formData) => validateContact(readContactForm(formData)),
    send: (formData) => sendContact(formData, { simulateFailure }),
  });

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = event.target;
    setValues((previous) => ({ ...previous, [name]: value }));
  }

  const summaryItems = CONTACT_FIELDS.filter((field) => errors[field]).map((field) => ({
    fieldId: FIELD_IDS[field],
    message: errors[field] as string,
  }));

  const card = `${formCard}${fill ? " lg:flex-1" : ""}`;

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

      <NoScriptNote />

      {status === "error" ? <FormFailure ref={failureRef} title={TEXT.failureTitle} /> : null}

      <ErrorSummary ref={summaryRef} title={formText.summaryTitle} errors={summaryItems} />

      {/* method="post": якщо натиснути, доки сторінка ще вантажить JavaScript, введене не потрапить в адресу. */}
      <form method="post" noValidate onSubmit={handleSubmit} className={`flex flex-col gap-6${fill ? " lg:flex-1" : ""}`}>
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

        <TrapField />

        <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-6">
          <Button
            type="submit"
            loading={status === "sending"}
            loadingText={formText.sending}
            className="w-full md:w-auto"
          >
            {TEXT.submit}
          </Button>
          <p className="text-small text-ink-muted">{TEXT.replyTime}</p>
        </div>

        <div className="flex flex-col items-start gap-2">
          <p className="text-caption text-ink-muted">
            {TEXT.privacy} <MailLink />
          </p>
          <PrivacyLink />
        </div>
      </form>
    </div>
  );
}
