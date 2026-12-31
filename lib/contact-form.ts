/*
  Форма заявки (секція contact): поля й перевірки. Спільне з формою відгуку — lib/form.ts.
  Без React і без браузерних API — той самий код викликає серверна функція (lib/contact-action.ts),
  щоб сервер повторив ті самі перевірки. Тексти помилок дає той, хто перевіряє: вони мовою сторінки (i18n/).
*/

import { cleanText, countCharacters, emailError, type EmailErrors, type FormErrors, type FormSubmitResult } from "./form";

/** Ліміт повідомлення в символах (docs/homepage.md). Атрибут maxLength не ставимо: він мовчки обрізає текст. */
export const MESSAGE_MAX_LENGTH = 2000;

/** Поля форми в порядку на сторінці (у цьому ж порядку йдуть рядки зведення помилок). */
export const CONTACT_FIELDS = ["name", "email", "message"] as const;

export type ContactField = (typeof CONTACT_FIELDS)[number];
export type ContactValues = Record<ContactField, string>;
export type ContactErrors = FormErrors<ContactField>;
export type ContactSubmitResult = FormSubmitResult<ContactErrors>;

/** Тексти помилок мовою сторінки: `common.contactForm.errors` і `common.form.emailErrors` у словнику. */
export interface ContactErrorTexts {
  nameEmpty: string;
  messageEmpty: string;
  messageTooLong: string;
  email: EmailErrors;
}

/** Зчитує поля з FormData, без пробілів по краях — однаково в браузері й на сервері. */
export function readContactForm(formData: FormData): ContactValues {
  return {
    name: cleanText(formData.get("name")),
    email: cleanText(formData.get("email")),
    message: cleanText(formData.get("message")),
  };
}

/**
 * Перевіряє заявку: порожнє імʼя, порожня пошта, пошта не у форматі name@example.com,
 * порожнє повідомлення, повідомлення понад 2000 символів.
 * Повертає помилки по полях; порожній обʼєкт — помилок немає.
 */
export function validateContact({ name, email, message }: ContactValues, text: ContactErrorTexts): ContactErrors {
  const errors: ContactErrors = {};

  if (!name) errors.name = text.nameEmpty;

  const badEmail = emailError(email, text.email);
  if (badEmail) errors.email = badEmail;

  if (!message) errors.message = text.messageEmpty;
  else if (countCharacters(message) > MESSAGE_MAX_LENGTH) errors.message = text.messageTooLong;

  return errors;
}
