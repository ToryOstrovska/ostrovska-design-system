import type { FeedbackSubmitResult } from "@/lib/feedback-form";

/* Заглушка серверної функції submitFeedback для Storybook: лише затримка й «успіх», без листа. */

const FAKE_DELAY_MS = 1200;

export async function submitFeedback(formData: FormData): Promise<FeedbackSubmitResult> {
  void formData;
  await new Promise((resolve) => setTimeout(resolve, FAKE_DELAY_MS));
  return { ok: true };
}
