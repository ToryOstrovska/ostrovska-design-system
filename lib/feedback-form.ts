/*
  Форма відгуку (/feedback): поля й перевірки. Спільне з формою заявки — lib/form.ts.
  Без React і без браузерних API: ті самі перевірки повторює сервер (lib/feedback-action.ts). Тексти — docs/feedback.md.
*/

import { cleanText, countCharacters, emailError, type FormErrors, type FormSubmitResult } from "./form";

/** Межі відгуку в символах, без пробілів по краях. */
export const FEEDBACK_MIN_LENGTH = 40;
export const FEEDBACK_MAX_LENGTH = 3500;

/** Межа посади й компанії в символах. Та сама в адмінці (keystatic.config.ts). */
export const POSITION_MAX_LENGTH = 220;

/** «Ми працювали разом як». Ті самі значення, що в полі «Звʼязок» колекції `reviews` (keystatic.config.ts). */
export const RELATIONS = [
  { value: "client", label: "Клієнт" },
  { value: "colleague", label: "Колега" },
  { value: "mentor", label: "Ментор" },
  { value: "lecturer", label: "Лектор" },
  { value: "other", label: "Інше" },
] as const;

/** Текст згоди біля галочки. Він же стоїть у листі: видно, на що саме погодилася людина. */
export const CONSENT_TEXT =
  "Погоджуюсь, що на сайті опублікують мій відгук, ім’я, посаду, компанію і те, як ми працювали разом. Згоду можна відкликати будь-коли.";

/** Поля в порядку на сторінці (у цьому ж порядку йдуть рядки зведення помилок). */
export const FEEDBACK_FIELDS = ["name", "position", "email", "relation", "relationOther", "message", "consent"] as const;

export type FeedbackField = (typeof FEEDBACK_FIELDS)[number];
export type FeedbackValues = Record<Exclude<FeedbackField, "consent">, string> & { consent: boolean };
export type FeedbackErrors = FormErrors<FeedbackField>;
export type FeedbackSubmitResult = FormSubmitResult<FeedbackErrors>;

/** Тексти помилок (docs/feedback.md); для пошти — `EMAIL_ERRORS` у lib/form.ts. */
export const FEEDBACK_ERRORS = {
  nameEmpty: "Введіть ім’я та прізвище",
  positionEmpty: "Введіть посаду й компанію",
  positionTooLong: `Посада й компанія мають бути не довшими за ${POSITION_MAX_LENGTH} символів`,
  relationEmpty: "Виберіть, як ми працювали разом",
  relationOtherEmpty: "Напишіть, як саме ми працювали разом",
  messageEmpty: "Напишіть відгук",
  messageTooShort: `Відгук має бути не коротшим за ${FEEDBACK_MIN_LENGTH} символів`,
  messageTooLong: `Відгук має бути не довшим за ${FEEDBACK_MAX_LENGTH} символів`,
  consentEmpty: "Підтвердьте згоду на публікацію відгуку",
} as const;

/** Зчитує поля з FormData — однаково в браузері й на сервері. Свій текст звʼязку має сенс лише з «Інше». */
export function readFeedbackForm(formData: FormData): FeedbackValues {
  const read = (field: FeedbackField) => cleanText(formData.get(field));
  const relation = read("relation");
  return {
    name: read("name"),
    position: read("position"),
    email: read("email"),
    relation,
    relationOther: relation === "other" ? read("relationOther") : "",
    message: read("message"),
    consent: read("consent") !== "",
  };
}

/** Перевіряє відгук. Повертає помилки по полях; порожній обʼєкт — помилок немає. */
export function validateFeedback(values: FeedbackValues): FeedbackErrors {
  const errors: FeedbackErrors = {};

  if (!values.name) errors.name = FEEDBACK_ERRORS.nameEmpty;
  if (!values.position) errors.position = FEEDBACK_ERRORS.positionEmpty;
  else if (countCharacters(values.position) > POSITION_MAX_LENGTH) errors.position = FEEDBACK_ERRORS.positionTooLong;

  const badEmail = emailError(values.email);
  if (badEmail) errors.email = badEmail;

  if (!RELATIONS.some(({ value }) => value === values.relation)) errors.relation = FEEDBACK_ERRORS.relationEmpty;
  else if (values.relation === "other" && !values.relationOther) errors.relationOther = FEEDBACK_ERRORS.relationOtherEmpty;

  const length = countCharacters(values.message);
  if (length === 0) errors.message = FEEDBACK_ERRORS.messageEmpty;
  else if (length < FEEDBACK_MIN_LENGTH) errors.message = FEEDBACK_ERRORS.messageTooShort;
  else if (length > FEEDBACK_MAX_LENGTH) errors.message = FEEDBACK_ERRORS.messageTooLong;

  if (!values.consent) errors.consent = FEEDBACK_ERRORS.consentEmpty;

  return errors;
}

/** «Клієнт» або «Інше: разом навчались». */
export function relationText({ relation, relationOther }: FeedbackValues): string {
  const label = RELATIONS.find(({ value }) => value === relation)?.label ?? relation;
  return relationOther ? `${label}: ${relationOther}` : label;
}
