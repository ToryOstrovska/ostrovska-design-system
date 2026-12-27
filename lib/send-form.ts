import type { FormSubmitResult } from "./form";

/*
  Надсилання форми з браузера: викликає її серверну функцію, яка повторює перевірки й надсилає лист через Resend.
  Ключів тут немає: усе, що потрапляє в браузер, — публічне. У Storybook серверні функції підмінено заглушками
  (.storybook/mocks/), листів звідти не буває.
*/

export interface SendFormOptions {
  /** Імітувати збій сервера без запиту. Вмикається лише пропсом форми (`simulateFailure`), в історіях Storybook. */
  simulateFailure?: boolean;
}

/** Затримка імітованого збою, щоб було видно стан «Надсилаю…». */
const FAKE_DELAY_MS = 1200;

export async function sendForm<Errors>(
  submit: (formData: FormData) => Promise<FormSubmitResult<Errors>>,
  formData: FormData,
  { simulateFailure }: SendFormOptions = {},
): Promise<FormSubmitResult<Errors>> {
  if (simulateFailure) {
    await new Promise((resolve) => setTimeout(resolve, FAKE_DELAY_MS));
    return { ok: false, reason: "failed" };
  }
  return submit(formData);
}
