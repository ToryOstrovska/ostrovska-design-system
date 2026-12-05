/*
  Форма заявки (секція contact): поля, перевірки й пастка для ботів.
  Без React і без браузерних API — той самий код на кроці 5 викличе серверна функція,
  щоб сервер повторив ті самі перевірки. Тексти помилок — з docs/homepage.md («Тексти форми»).
*/

/** Ліміт повідомлення в символах (docs/homepage.md). Атрибут maxLength не ставимо: він мовчки обрізає текст. */
export const MESSAGE_MAX_LENGTH = 1000;

/** Поля форми в порядку на сторінці (у цьому ж порядку йдуть рядки зведення помилок). */
export const CONTACT_FIELDS = ["name", "email", "message"] as const;

export type ContactField = (typeof CONTACT_FIELDS)[number];
export type ContactValues = Record<ContactField, string>;
export type ContactErrors = Partial<Record<ContactField, string>>;

/**
 * Пастка для ботів. Людина її не бачить і не заповнює; заповнена — тиха «успішна» відповідь без листа.
 * Назва нейтральна й не схожа на те, що браузер заповнює сам (website, url, company, address,
 * phone, name, email): евристики автозаповнення Chrome шукають саме такі слова в name, id і підписі.
 * Колишня назва `company_site` («Сайт компанії») під них підпадала: Chrome заповнив пастку,
 * і справжня заявка пропала як «бот».
 */
export const TRAP_FIELD = "fox_snack";

/**
 * autocomplete пастки. `off` Chrome для адрес ігнорує й однаково вгадує тип за назвою;
 * нерозпізнане значення (не з переліку HTML) Chrome позначає як невідомий тип і не заповнює.
 */
export const TRAP_AUTOCOMPLETE = "fox-snack-ignore";

/** Тексти помилок (docs/homepage.md). */
export const CONTACT_ERRORS = {
  nameEmpty: "Введіть імʼя",
  emailEmpty: "Введіть свою пошту",
  emailFormat: "Введіть пошту у форматі name@example.com",
  messageEmpty: "Напишіть, з чим вам допомогти",
  messageTooLong: `Повідомлення має бути не довшим за ${MESSAGE_MAX_LENGTH} символів`,
} as const;

// name@example.com: щось без пробілів і @, потім @, домен із крапкою.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Довжина в символах, а не в UTF-16 одиницях: емодзі рахується як один символ. */
export function countCharacters(value: string): number {
  return Array.from(value).length;
}

/** Обрізає пробіли по краях кожного поля. Перевірка й надсилання працюють уже з цими значеннями. */
export function normalizeContact(values: Partial<Record<ContactField, unknown>>): ContactValues {
  const read = (key: ContactField) => (typeof values[key] === "string" ? (values[key] as string).trim() : "");
  return { name: read("name"), email: read("email"), message: read("message") };
}

/**
 * Перевіряє заявку. Спершу обрізає пробіли по краях, потім перевіряє:
 * порожнє імʼя, порожня пошта, пошта не у форматі name@example.com,
 * порожнє повідомлення, повідомлення понад 1000 символів.
 * Повертає помилки по полях; порожній обʼєкт — помилок немає.
 */
export function validateContact(input: Partial<Record<ContactField, unknown>>): ContactErrors {
  const { name, email, message } = normalizeContact(input);
  const errors: ContactErrors = {};

  if (!name) errors.name = CONTACT_ERRORS.nameEmpty;

  if (!email) errors.email = CONTACT_ERRORS.emailEmpty;
  else if (!EMAIL_PATTERN.test(email)) errors.email = CONTACT_ERRORS.emailFormat;

  if (!message) errors.message = CONTACT_ERRORS.messageEmpty;
  else if (countCharacters(message) > MESSAGE_MAX_LENGTH) errors.message = CONTACT_ERRORS.messageTooLong;

  return errors;
}

/**
 * Відповідь серверної функції submitContact (lib/contact-action.ts):
 * `ok` — лист надіслано (або спрацювала пастка); `invalid` — помилки перевірки в тому ж форматі,
 * що на клієнті; `failed` — лист не пішов (немає ключа, помилка Resend).
 */
export type ContactSubmitResult =
  | { ok: true }
  | { ok: false; reason: "invalid"; errors: ContactErrors }
  | { ok: false; reason: "failed" };

/** Чи є хоч одна помилка. */
export function hasErrors(errors: ContactErrors): boolean {
  return CONTACT_FIELDS.some((field) => Boolean(errors[field]));
}

/** Чи заповнена пастка (значення з FormData або JSON). */
export function isTrapFilled(value: unknown): boolean {
  return typeof value === "string" && value.trim() !== "";
}

/** Зчитує поля й пастку з FormData — однаково в браузері й на сервері. */
export function readContactForm(formData: FormData): { values: ContactValues; trap: unknown } {
  return {
    values: normalizeContact({
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
    }),
    trap: formData.get(TRAP_FIELD),
  };
}
