import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { FeedbackForm } from "@/src/components/sections/FeedbackForm";
import { at, viewports } from "./viewports";

/**
 * Форма відгуку, сторінка /feedback. На сайті лист іде через Resend; у Storybook серверна функція підмінена
 * заглушкою без листа (.storybook/mocks/feedback-action.ts).
 */
const meta = {
  title: "Sections/FeedbackForm",
  component: FeedbackForm,
  parameters: { layout: "fullscreen", viewport: { options: viewports } },
  args: { simulateFailure: false },
  decorators: [
    (Story) => (
      <div className="bg-grid px-gutter-mobile py-section-mobile">
        <div className="mx-auto w-full max-w-form">
          <Story />
        </div>
      </div>
    ),
  ],
} satisfies Meta<typeof FeedbackForm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const W375Light: Story = { name: "375 · світла", globals: at("w375", "light") };
export const W1440Dark: Story = { name: "1440 · темна", globals: at("w1440", "dark") };

const submit = async (canvasElement: HTMLElement) => {
  const canvas = within(canvasElement);
  await userEvent.click(canvas.getByRole("button", { name: "Надіслати відгук" }));
  return canvas;
};

/** Порожня форма: зведення над полями, текст біля кожного поля, фокус на зведенні. */
export const Errors: Story = {
  play: async ({ canvasElement }) => {
    const canvas = await submit(canvasElement);
    const summary = await canvas.findByRole("group", { name: "Перевірте форму" });
    await waitFor(() => expect(summary).toHaveFocus());
    await expect(within(summary).getAllByRole("link")).toHaveLength(6);
  },
};
export const ErrorsDark: Story = { ...Errors, globals: { theme: "dark" } };

/** «Інше» відкриває ще одне обовʼязкове поле. */
export const Other: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("radio", { name: "Інше" }));
    await expect(await canvas.findByLabelText("Напишіть, як саме")).toBeVisible();
  },
};

const filled = {
  name: "Зразок Імені",
  position: "Посада, Компанія",
  email: "name@example.com",
  relation: "client",
  message:
    "Зразок тексту для перевірки форми. Він нічого не означає, лише набирає потрібну довжину: не менше сорока символів і не більше трьох тисяч п’ятисот, разом із пробілами.",
  consent: true,
};

/** Посада на 221 символ: текст не обрізано, помилка біля поля й у зведенні. */
export const PositionTooLong: Story = {
  args: { defaultValues: { ...filled, position: "а".repeat(221) } },
  play: async ({ canvasElement }) => {
    const canvas = await submit(canvasElement);
    const summary = await canvas.findByRole("group", { name: "Перевірте форму" });
    await expect(within(summary).getAllByRole("link")).toHaveLength(1);
    await expect(canvas.getByLabelText("Посада і компанія")).toHaveValue("а".repeat(221));
  },
};

/** Успіх: картка «Дякую» замість форми, фокус на заголовку. */
export const Success: Story = {
  args: { defaultValues: filled },
  play: async ({ canvasElement }) => {
    const canvas = await submit(canvasElement);
    const title = await canvas.findByRole("heading", { name: "Дякую за відгук!" }, { timeout: 3000 });
    await waitFor(() => expect(title).toHaveFocus());
  },
};
export const SuccessDark: Story = { ...Success, globals: { theme: "dark" } };

/** Збій: повідомлення з поштою над формою, введене лишається. */
export const Failure: Story = {
  args: { simulateFailure: true, defaultValues: filled },
  play: async ({ canvasElement }) => {
    const canvas = await submit(canvasElement);
    const failure = await canvas.findByRole("group", { name: "Відгук не надіслався" }, { timeout: 3000 });
    await waitFor(() => expect(failure).toHaveFocus());
    await expect(canvas.getByLabelText("Ім’я та прізвище")).toHaveValue("Зразок Імені");
  },
};
