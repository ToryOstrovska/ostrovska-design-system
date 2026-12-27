"use server";

/*
  Серверна функція форми заявки (Server Action). Повторює ті самі перевірки, що й клієнт, тим самим модулем
  lib/contact-form.ts; пастка, ключ і надсилання — lib/form-mail.ts, спільні з формою відгуку.
*/

import { readContactForm, validateContact, type ContactSubmitResult } from "./contact-form";
import { sentAtLine, submitFormByMail } from "./form-mail";

export async function submitContact(formData: FormData): Promise<ContactSubmitResult> {
  return submitFormByMail(formData, {
    tag: "submitContact",
    read: readContactForm,
    validate: validateContact,
    compose: ({ name, email, message }) => ({
      subject: `Заявка з сайту від ${name}`,
      lines: [`Ім’я: ${name}`, `Пошта: ${email}`, sentAtLine(), "", "Повідомлення:", message],
    }),
  });
}
