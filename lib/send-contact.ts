import type { ContactSubmitResult } from "./contact-form";
import { submitContact } from "./contact-action";

/*
  Надсилання заявки з браузера: викликає серверну функцію submitContact (lib/contact-action.ts),
  яка повторює перевірки й надсилає лист через Resend. Ключів тут немає: усе, що потрапляє
  в браузер, — публічне. У Storybook lib/contact-action.ts підмінено заглушкою
  (.storybook/mocks/contact-action.ts), листів звідти не буває.
*/

export interface SendContactOptions {
  /** Імітувати збій сервера без запиту. Вмикається лише пропсом форми (`simulateFailure`), в історіях Storybook. */
  simulateFailure?: boolean;
}

/** Затримка імітованого збою, щоб було видно стан «Надсилаю…». */
const FAKE_DELAY_MS = 1200;

/** Надсилає заявку (поля й пастку з FormData форми) на сервер. */
export async function sendContact(formData: FormData, options: SendContactOptions = {}): Promise<ContactSubmitResult> {
  if (options.simulateFailure) {
    await new Promise((resolve) => setTimeout(resolve, FAKE_DELAY_MS));
    return { ok: false, reason: "failed" };
  }
  return submitContact(formData);
}
