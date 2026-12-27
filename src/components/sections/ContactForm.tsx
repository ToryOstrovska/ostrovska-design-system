"use client";

import { useState, type ChangeEvent } from "react";
import { useLang, useText } from "@/i18n/client";
import { Button } from "@/components/Button/Button";
import { ErrorSummary } from "@/components/ErrorSummary/ErrorSummary";
import { FormField } from "@/components/FormField/FormField";
import { FormMessage } from "@/components/FormMessage/FormMessage";
import iconArrow from "@/assets/icon-arrow-up-right.svg";
import "@/components/Button/Arrow.css";
import {
  CONTACT_FIELDS,
  readContactForm,
  validateContact,
  type ContactField,
  type ContactValues,
} from "@/lib/contact-form";
import { LANG_FIELD } from "@/lib/form";
import { sendContact } from "@/lib/send-contact";
import { FormFailure, formCard, MailLink, NoScriptNote, TrapField } from "./FormParts";
import { useFormSubmit } from "./useFormSubmit";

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
  const { contactForm: text, form, newTab } = useText("common");
  const lang = useLang();
  const [values, setValues] = useState<ContactValues>({ name: "", email: "", message: "", ...defaultValues });
  const { errors, status, handleSubmit, summaryRef, failureRef, successRef } = useFormSubmit<ContactField>({
    validate: (formData) => validateContact(readContactForm(formData), { ...text.errors, email: form.emailErrors }),
    send: (formData) => {
      formData.set(LANG_FIELD, lang);
      return sendContact(formData, { simulateFailure });
    },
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
        <FormMessage ref={successRef} tone="success" title={text.successTitle}>
          <p>{text.successText}</p>
          <p>
            <a
              href={BEHANCE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-small font-semibold text-accent decoration-2 underline-offset-4 underline-reveal hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {text.successLink}
              <svg viewBox="0 0 16 16" className="arrow-nudge size-4 shrink-0" aria-hidden="true">
                <use href={`${iconArrow.src}#icon`} />
              </svg>
              <span className="sr-only">{newTab}</span>
            </a>
          </p>
        </FormMessage>
      </div>
    );
  }

  return (
    <div className={card}>
      <p className="text-body text-ink-muted">{text.lead}</p>

      <NoScriptNote />

      {status === "error" ? <FormFailure ref={failureRef} title={text.failureTitle} /> : null}

      <ErrorSummary ref={summaryRef} title={form.summaryTitle} errors={summaryItems} />

      {/* method="post": якщо натиснути, доки сторінка ще вантажить JavaScript, введене не потрапить в адресу. */}
      <form method="post" noValidate onSubmit={handleSubmit} className={`flex flex-col gap-6${fill ? " lg:flex-1" : ""}`}>
        <div className="grid gap-6 md:grid-cols-2 md:gap-4">
          <FormField
            id={FIELD_IDS.name}
            name="name"
            label={text.labels.name}
            placeholder={text.placeholders.name}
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
            label={text.labels.email}
            placeholder={text.placeholders.email}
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
          label={text.labels.message}
          placeholder={text.placeholders.message}
          autoComplete="off"
          rows={4}
          hint={text.messageHint}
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
            loadingText={form.sending}
            className="w-full md:w-auto"
          >
            {text.submit}
          </Button>
          <p className="text-small text-ink-muted">{text.replyTime}</p>
        </div>

        <p className="text-caption text-ink-muted">
          {text.privacy} <MailLink />
        </p>
      </form>
    </div>
  );
}
