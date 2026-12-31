/*
  Форма відгуку (/feedback): поля й перевірки. Спільне з формою заявки — lib/form.ts.
  Без React і без браузерних API: ті самі перевірки повторює сервер (lib/feedback-action.ts). Тексти — у словнику (i18n/).
*/

import { cleanText, countCharacters, emailError, type EmailErrors, type FormErrors, type FormSubmitResult } from "./form";

/** Межі відгуку в символах, без пробілів по краях. */
export const FEEDBACK_MIN_LENGTH = 40;
export const FEEDBACK_MAX_LENGTH = 3500;

/** Межа посади й компанії в символах. Та сама в адмінці (keystatic.config.ts). */
export const POSITION_MAX_LENGTH = 220;

/** «Ми працювали разом як»: ті самі значення, що в полі «Звʼязок» колекції `reviews` (keystatic.config.ts). Назви — `feedback.relations` у словнику. */
export const RELATIONS = ["client", "colleague", "mentor", "lecturer", "other"] as const;

export type Relation = (typeof RELATIONS)[number];

/** Поля в порядку на сторінці (у цьому ж порядку йдуть рядки зведення помилок). */
export const FEEDBACK_FIELDS = ["name", "position", "email", "relation", "relationOther", "message", "consent"] as const;

export type FeedbackField = (typeof FEEDBACK_FIELDS)[number];
export type FeedbackValues = Record<Exclude<FeedbackField, "consent">, string> & { consent: boolean };
export type FeedbackErrors = FormErrors<FeedbackField>;
export type FeedbackSubmitResult = FormSubmitResult<FeedbackErrors>;

/** Тексти помилок мовою сторінки: `feedback.errors` і `common.form.emailErrors` у словнику. */
export type FeedbackErrorTexts = Record<
  | "nameEmpty"
  | "positionEmpty"
  | "positionTooLong"
  | "relationEmpty"
  | "relationOtherEmpty"
  | "messageEmpty"
  | "messageTooShort"
  | "messageTooLong"
  | "consentEmpty",
  string
> & { email: EmailErrors };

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
export function validateFeedback(values: FeedbackValues, text: FeedbackErrorTexts): FeedbackErrors {
  const errors: FeedbackErrors = {};

  if (!values.name) errors.name = text.nameEmpty;
  if (!values.position) errors.position = text.positionEmpty;
  else if (countCharacters(values.position) > POSITION_MAX_LENGTH) errors.position = text.positionTooLong;

  const badEmail = emailError(values.email, text.email);
  if (badEmail) errors.email = badEmail;

  if (!RELATIONS.some((value) => value === values.relation)) errors.relation = text.relationEmpty;
  else if (values.relation === "other" && !values.relationOther) errors.relationOther = text.relationOtherEmpty;

  const length = countCharacters(values.message);
  if (length === 0) errors.message = text.messageEmpty;
  else if (length < FEEDBACK_MIN_LENGTH) errors.message = text.messageTooShort;
  else if (length > FEEDBACK_MAX_LENGTH) errors.message = text.messageTooLong;

  if (!values.consent) errors.consent = text.consentEmpty;

  return errors;
}

/** «Клієнт» або «Інше: разом навчались». */
export function relationText({ relation, relationOther }: FeedbackValues, labels: Record<Relation, string>): string {
  const label = labels[relation as Relation];
  return relationOther ? `${label}: ${relationOther}` : label;
}
