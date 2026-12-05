"use server";

/*
  Серверна функція форми заявки (Server Action). Повторює ті самі перевірки, що й клієнт,
  тим самим модулем lib/contact-form.ts: readContactForm → isTrapFilled → validateContact.
  Лист — через Resend. Ключ — лише зі змінної середовища RESEND_API_KEY на сервері
  (.env.local локально, Vercel → Environment Variables). У браузер ключ не потрапляє.
*/

import { Resend } from "resend";
import { hasErrors, isTrapFilled, readContactForm, validateContact, type ContactSubmitResult } from "./contact-form";

const FROM = "Сайт-портфоліо <onboarding@resend.dev>";
const TO = "viktoriiaostrovskade@gmail.com";
const TIME_ZONE = "Europe/Berlin";

/** Лічильник викликів — лише в розробці, щоб перевірити: подвійне натискання = одна заявка. */
let devCalls = 0;

/** Дата й час надсилання за Берліном, напр. «5 грудня 2026 р. о 14:03». */
function formatSentAt(date: Date): string {
  return new Intl.DateTimeFormat("uk-UA", { timeZone: TIME_ZONE, dateStyle: "long", timeStyle: "short" }).format(date);
}

/** Коротка причина для лога сервера: без даних форми й без ключа. */
function logFailure(reason: string) {
  console.error(`[submitContact] лист не надіслано: ${reason}`);
}

export async function submitContact(formData: FormData): Promise<ContactSubmitResult> {
  // Функцію можна викликати прямим POST, тож вхід перевіряємо так само суворо, як із форми.
  if (!(formData instanceof FormData)) return { ok: false, reason: "failed" };

  if (process.env.NODE_ENV !== "production") {
    devCalls += 1;
    console.info(`[submitContact] виклик №${devCalls}`);
  }

  const { values, trap } = readContactForm(formData);

  // Пастка заповнена — бот: тихий «успіх», листа немає. У лог — лише факт, без даних форми.
  if (isTrapFilled(trap)) {
    console.warn("[submitContact] пастка спрацювала: лист не надіслано");
    return { ok: true };
  }

  const errors = validateContact(values);
  if (hasErrors(errors)) return { ok: false, reason: "invalid", errors };

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    logFailure("немає змінної RESEND_API_KEY");
    return { ok: false, reason: "failed" };
  }

  // Переноси рядків у темі листа недопустимі: зводимо будь-які пробіли до одного.
  const subjectName = values.name.replace(/\s+/g, " ");
  const text = [
    `Імʼя: ${values.name}`,
    `Пошта: ${values.email}`,
    `Надіслано: ${formatSentAt(new Date())} (${TIME_ZONE})`,
    "",
    "Повідомлення:",
    values.message,
  ].join("\n");

  try {
    const { error } = await new Resend(apiKey).emails.send({
      from: FROM,
      to: TO,
      replyTo: values.email,
      subject: `Заявка з сайту від ${subjectName}`,
      text,
    });
    if (error) {
      logFailure(`Resend відповів помилкою ${error.name}: ${error.message}`);
      return { ok: false, reason: "failed" };
    }
  } catch (cause) {
    logFailure(`Resend недоступний (${cause instanceof Error ? cause.message : "невідома помилка"})`);
    return { ok: false, reason: "failed" };
  }

  return { ok: true };
}
