"use server";

/*
  Серверна функція форми заявки (Server Action). Повторює ті самі перевірки, що й клієнт, тим самим модулем
  lib/contact-form.ts; пастка, ключ і надсилання — lib/form-mail.ts, спільні з формою відгуку.
*/

import { readContactForm, validateContact, type ContactSubmitResult } from "./contact-form";
import { formTexts, langLines, sentAtLine, submitFormByMail } from "./form-mail";

export async function submitContact(formData: FormData): Promise<ContactSubmitResult> {
  return submitFormByMail(formData, {
    tag: "submitContact",
    read: readContactForm,
    validate: (values, lang) => {
      const { contactForm, form } = formTexts(lang, "common");
      return validateContact(values, { ...contactForm.errors, email: form.emailErrors });
    },
    compose: ({ name, email, message }, lang) => ({
      subject: `Заявка з сайту від ${name}`,
      lines: [`Ім’я: ${name}`, `Пошта: ${email}`, sentAtLine(), ...langLines(lang), "", "Повідомлення:", message],
    }),
  });
}
