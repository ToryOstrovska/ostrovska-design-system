/*
  Спільне для форм сайту (заявка, відгук): пастка для ботів, перевірка пошти, читання полів і вигляд відповіді сервера.
  Без React і без браузерних API: той самий код працює в браузері й на сервері.
*/

/** Пошта Вікторії: сюди йдуть листи з форм, її ж показує повідомлення про збій. */
export const OWNER_EMAIL = "viktoriiaostrovskade@gmail.com";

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

/** Мова сторінки, з якої надіслано форму: за нею сервер повторює ті самі тексти помилок. */
export const LANG_FIELD = "lang";

/** Скільки мілісекунд форма вже була на сторінці, коли натиснули кнопку. Рахує браузер (useFormSubmit). */
export const AGE_FIELD = "form_age";

/** Людина не заповнить форму швидше. */
const MIN_AGE_MS = 3000;

/** Чи надіслано форму зашвидко. Часу немає або він некоректний – `false`: це лише додаткова перевірка. */
export function isTooFast(age: unknown): boolean {
  return typeof age === "string" && /^\d+$/.test(age) && Number(age) < MIN_AGE_MS;
}

/** Чи заповнена пастка (значення з FormData або JSON). */
export function isTrapFilled(value: unknown): boolean {
  return typeof value === "string" && value.trim() !== "";
}

/** Тексти помилок пошти мовою сторінки: `common.form.emailErrors` у словнику. */
export interface EmailErrors {
  empty: string;
  format: string;
}

// name@example.com: щось без пробілів і @, потім @, домен із крапкою.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Помилка пошти або `undefined`, якщо все гаразд. */
export function emailError(email: string, text: EmailErrors): string | undefined {
  if (!email) return text.empty;
  if (!EMAIL_PATTERN.test(email)) return text.format;
}

/** Довжина в символах, а не в UTF-16 одиницях: емодзі рахується як один символ. */
export function countCharacters(value: string): number {
  return Array.from(value).length;
}

/**
 * Текст поля без пробілів по краях. Дорогою на сервер браузер перетворює перенос рядка на два знаки (CRLF):
 * повертаємо один, інакше сервер нарахував би більше символів, ніж форма.
 */
export function cleanText(value: unknown): string {
  return typeof value === "string" ? value.replace(/\r\n/g, "\n").trim() : "";
}

/** Помилки за назвами полів; порожній обʼєкт — помилок немає. */
export type FormErrors<Field extends string> = Partial<Record<Field, string>>;

/** Чи є хоч одна помилка. */
export function hasErrors(errors: FormErrors<string>): boolean {
  return Object.values(errors).some(Boolean);
}

/**
 * Відповідь серверної функції форми:
 * `ok` — лист надіслано (або спрацювала пастка); `invalid` — помилки перевірки в тому ж форматі,
 * що на клієнті; `failed` — лист не пішов (немає ключа, помилка Resend, надіслано зашвидко, денна межа).
 */
export type FormSubmitResult<Errors> =
  | { ok: true }
  | { ok: false; reason: "invalid"; errors: Errors }
  | { ok: false; reason: "failed" };
