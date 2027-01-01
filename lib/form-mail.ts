/*
  Серверна частина форм (заявка, відгук): пастка → перевірки → час заповнення → денна межа → лист через Resend.
  Викликають лише Server Actions (lib/contact-action.ts, lib/feedback-action.ts); у браузер цей файл не потрапляє.
  Ключ — лише зі змінної середовища RESEND_API_KEY на сервері (.env.local локально, Vercel → Environment Variables).
*/

import { Resend } from "resend";
import { dictionaries } from "../i18n";
import type { Texts, TextSection } from "../i18n/types";
import { AGE_FIELD, hasErrors, isTooFast, isTrapFilled, LANG_FIELD, OWNER_EMAIL, TRAP_FIELD, type FormErrors, type FormSubmitResult } from "./form";
import { takeDailyMail } from "./form-limit";
import { defaultLang, isLang, type Lang } from "./i18n";

const FROM = "Сайт-портфоліо <onboarding@resend.dev>";
const TIME_ZONE = "Europe/Berlin";

/** Лічильник викликів — лише в розробці, щоб перевірити: подвійне натискання = один лист. */
const devCalls: Record<string, number> = {};

/** Рядок листа з датою й часом надсилання за Берліном, напр. «Надіслано: 5 грудня 2026 р. о 14:03 (Europe/Berlin)». */
export function sentAtLine(): string {
  const sentAt = new Intl.DateTimeFormat("uk-UA", { timeZone: TIME_ZONE, dateStyle: "long", timeStyle: "short" }).format(new Date());
  return `Надіслано: ${sentAt} (${TIME_ZONE})`;
}

/** Назва мови в листі: листи Вікторії завжди українською. */
const langInMail: Record<Lang, string> = { uk: "українська", de: "німецька", en: "англійська" };

/** Рядок листа про мову сторінки. Українська — звична, тож про неї лист не каже. */
export const langLines = (lang: Lang) => (lang === defaultLang ? [] : [`Мова сторінки: ${langInMail[lang]}`]);

/** Розділ словника мовою форми: ті самі тексти, які бачила людина. Немає перекладу — українські. */
export const formTexts = <Section extends TextSection>(lang: Lang, section: Section) =>
  (dictionaries[lang][section] ?? dictionaries[defaultLang][section]) as Texts[Section];

export interface FormMailOptions<Values extends { email: string }, Field extends string> {
  /** Назва серверної функції для лога: `submitContact`. */
  tag: string;
  read: (formData: FormData) => Values;
  validate: (values: Values, lang: Lang) => FormErrors<Field>;
  /** Тема й рядки листа. Відповідь на лист іде на пошту з форми. */
  compose: (values: Values, lang: Lang) => { subject: string; lines: string[] };
}

export async function submitFormByMail<Values extends { email: string }, Field extends string>(
  formData: FormData,
  { tag, read, validate, compose }: FormMailOptions<Values, Field>,
): Promise<FormSubmitResult<FormErrors<Field>>> {
  /** Коротка причина для лога сервера: без даних форми й без ключа. */
  const fail = (reason: string) => {
    console.error(`[${tag}] лист не надіслано: ${reason}`);
    return { ok: false, reason: "failed" } as const;
  };

  // Функцію можна викликати прямим POST, тож вхід перевіряємо так само суворо, як із форми.
  if (!(formData instanceof FormData)) return { ok: false, reason: "failed" };

  if (process.env.NODE_ENV !== "production") {
    devCalls[tag] = (devCalls[tag] ?? 0) + 1;
    console.info(`[${tag}] виклик №${devCalls[tag]}`);
  }

  // Пастка заповнена — бот: тихий «успіх», листа немає. У лог — лише факт, без даних форми.
  if (isTrapFilled(formData.get(TRAP_FIELD))) {
    console.warn(`[${tag}] пастка спрацювала: лист не надіслано`);
    return { ok: true };
  }

  const values = read(formData);
  const sentLang = formData.get(LANG_FIELD);
  const lang = isLang(sentLang) ? sentLang : defaultLang;
  const errors = validate(values, lang);
  if (hasErrors(errors)) return { ok: false, reason: "invalid", errors };

  if (isTooFast(formData.get(AGE_FIELD))) return fail("форму надіслано зашвидко");

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return fail("немає змінної RESEND_API_KEY");

  if (!(await takeDailyMail(tag))) return fail("денну межу листів вичерпано");

  const { subject, lines } = compose(values, lang);

  try {
    const { error } = await new Resend(apiKey).emails.send({
      from: FROM,
      to: OWNER_EMAIL,
      replyTo: values.email,
      // Переноси рядків у темі листа недопустимі: зводимо будь-які пробіли до одного.
      subject: subject.replace(/\s+/g, " "),
      text: lines.join("\n"),
    });
    if (error) return fail(`Resend відповів помилкою ${error.name}: ${error.message}`);
  } catch (cause) {
    return fail(`Resend недоступний (${cause instanceof Error ? cause.message : "невідома помилка"})`);
  }

  return { ok: true };
}
