import { submitContact } from "./contact-action";
import { sendForm, type SendFormOptions } from "./send-form";

/** Надсилає заявку (поля й пастку з FormData форми) на сервер. */
export const sendContact = (formData: FormData, options?: SendFormOptions) => sendForm(submitContact, formData, options);
