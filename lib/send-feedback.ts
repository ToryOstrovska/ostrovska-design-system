import { submitFeedback } from "./feedback-action";
import { sendForm, type SendFormOptions } from "./send-form";

/** Надсилає відгук (поля й пастку з FormData форми) на сервер. */
export const sendFeedback = (formData: FormData, options?: SendFormOptions) => sendForm(submitFeedback, formData, options);
