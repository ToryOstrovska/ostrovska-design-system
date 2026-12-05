import type { ContactValues } from "./contact-form";

/*
  ЗАГЛУШКА надсилання заявки (крок 4, без листа). На кроці 5 замінюється лише ця функція:
  вона викличе серверну функцію, яка повторить validateContact з lib/contact-form.ts і надішле лист.
  Ключів тут немає і не буде: усе, що потрапляє в браузер, — публічне.
*/

export type SendContactResult = { ok: true } | { ok: false };

export interface SendContactOptions {
  /** Імітувати збій сервера. Вмикається лише пропсом форми (`simulateFailure`), наприклад в історії Storybook. */
  simulateFailure?: boolean;
}

/** Затримка «відповіді сервера», щоб було видно стан «Надсилаю…». */
const FAKE_DELAY_MS = 1200;

/** Скільки разів викликали заглушку: для перевірки, що подвійне натискання дає одну заявку. */
let calls = 0;

/** Імітує надсилання заявки. Повертає `{ ok: true }` або, з `simulateFailure`, `{ ok: false }`. */
export async function sendContact(values: ContactValues, options: SendContactOptions = {}): Promise<SendContactResult> {
  calls += 1;
  // Лог заглушки: лише номер виклику, без даних із форми.
  console.info(`[sendContact] виклик №${calls}`);
  void values;

  await new Promise((resolve) => setTimeout(resolve, FAKE_DELAY_MS));
  return options.simulateFailure ? { ok: false } : { ok: true };
}
