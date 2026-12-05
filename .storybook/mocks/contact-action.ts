import type { ContactSubmitResult } from "@/lib/contact-form";

/*
  Заглушка серверної функції submitContact для Storybook (підставляється в .storybook/main.ts).
  Storybook працює без сервера Next, тож листів звідси немає: лише затримка й «успіх».
*/

const FAKE_DELAY_MS = 1200;

export async function submitContact(formData: FormData): Promise<ContactSubmitResult> {
  void formData;
  await new Promise((resolve) => setTimeout(resolve, FAKE_DELAY_MS));
  return { ok: true };
}
