/*
  Форма заявки (секція contact): поля й перевірки. Спільне з формою відгуку — lib/form.ts.
  Без React і без браузерних API — той самий код викликає серверна функція (lib/contact-action.ts),
  щоб сервер повторив ті самі перевірки. Тексти помилок — з docs/homepage.md («Тексти форми»).
*/

import { cleanText, countCharacters, emailError, type FormErrors, type FormSubmitResult } from "./form";

/** Ліміт повідомлення в символах (docs/homepage.md). Атрибут maxLength не ставимо: він мовчки обрізає текст. */
export const MESSAGE_MAX_LENGTH = 1000;

/** Поля форми в порядку на сторінці (у цьому ж порядку йдуть рядки зведення помилок). */
export const CONTACT_FIELDS = ["name", "email", "message"] as const;

export type ContactField = (typeof CONTACT_FIELDS)[number];
export type ContactValues = Record<ContactField, string>;
export type ContactErrors = FormErrors<ContactField>;
export type ContactSubmitResult = FormSubmitResult<ContactErrors>;

/** Тексти помилок (docs/homepage.md); для пошти — `EMAIL_ERRORS` у lib/form.ts. */
export const CONTACT_ERRORS = {
  nameEmpty: "Введіть ім’я",
  messageEmpty: "Напишіть, з чим вам допомогти",
  messageTooLong: `Повідомлення має бути не довшим за ${MESSAGE_MAX_LENGTH} символів`,
} as const;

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
 * порожнє повідомлення, повідомлення понад 1000 символів.
 * Повертає помилки по полях; порожній обʼєкт — помилок немає.
 */
export function validateContact({ name, email, message }: ContactValues): ContactErrors {
  const errors: ContactErrors = {};

  if (!name) errors.name = CONTACT_ERRORS.nameEmpty;

  const badEmail = emailError(email);
  if (badEmail) errors.email = badEmail;

  if (!message) errors.message = CONTACT_ERRORS.messageEmpty;
  else if (countCharacters(message) > MESSAGE_MAX_LENGTH) errors.message = CONTACT_ERRORS.messageTooLong;

  return errors;
}
