"use server";

/*
  Серверна функція форми відгуку (Server Action): ті самі перевірки, що в браузері, і лист Вікторії.
  Нічого не публікує: на сайт відгук додає вона сама, в адмінці (колекція «Відгуки»).
*/

import { CONSENT_TEXT, readFeedbackForm, relationText, validateFeedback, type FeedbackSubmitResult } from "./feedback-form";
import { sentAtLine, submitFormByMail } from "./form-mail";

export async function submitFeedback(formData: FormData): Promise<FeedbackSubmitResult> {
  return submitFormByMail(formData, {
    tag: "submitFeedback",
    read: readFeedbackForm,
    validate: validateFeedback,
    compose: (values) => ({
      subject: "Новий відгук для сайту",
      lines: [
        `Ім’я та прізвище: ${values.name}`,
        `Посада і компанія: ${values.position}`,
        `Пошта (на сайті не показувати): ${values.email}`,
        `Ми працювали разом як: ${relationText(values)}`,
        sentAtLine(),
        "",
        "Відгук:",
        values.message,
        "",
        // Сюди доходить лише форма з галочкою: без неї перевірка повертає помилку.
        `Згода на публікацію: так. Текст згоди: «${CONSENT_TEXT}»`,
      ],
    }),
  });
}
