import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { ContactForm } from "@/src/components/sections/ContactForm";

/**
 * Форма заявки секції contact (сторінка, не компонент системи). На сайті заявка йде на сервер
 * і листом через Resend; у Storybook серверна функція підмінена заглушкою без листа
 * (.storybook/mocks/contact-action.ts). Історії «Збій» вмикають збій пропсом `simulateFailure`
 * і самі заповнюють та надсилають форму.
 */
const meta = {
  title: "Sections/ContactForm",
  component: ContactForm,
  argTypes: {
    simulateFailure: { control: "boolean", description: "Імітувати збій сервера (без запиту)" },
    defaultValues: { control: "object", description: "Початкові значення полів" },
  },
  args: { simulateFailure: false },
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-form bg-canvas p-8">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ContactForm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** Кілька помилок (порожні поля): зведення над формою, фокус на ньому, текст біля кожного поля. */
export const Errors: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Надіслати заявку" }));
    const summary = await canvas.findByRole("group", { name: "Перевірте форму" });
    // Фокус форма ставить в useEffect після рендеру, тому чекаємо.
    await waitFor(() => expect(summary).toHaveFocus());
  },
};

const filled = {
  name: "Олена",
  email: "olena@company.com",
  message: "Привіт! У нас інтернет-магазин косметики, хочемо переробити кошик і оформлення замовлення.",
};

/** Одна помилка: зведення немає, текст лише біля поля, фокус одразу в ньому. Введене лишається. */
export const OneError: Story = {
  args: { defaultValues: { ...filled, email: "olena@company" } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Надіслати заявку" }));
    const email = canvas.getByLabelText("Ваша пошта");
    await waitFor(() => expect(email).toHaveFocus());
    await expect(email).toHaveAccessibleDescription("Помилка: Введіть пошту у форматі name@example.com");
    await expect(email).toHaveValue("olena@company");
    await expect(canvas.queryByRole("group", { name: "Перевірте форму" })).toBeNull();
  },
};

const sendFilled: Story["play"] = async ({ canvasElement }) => {
  const canvas = within(canvasElement);
  await userEvent.click(canvas.getByRole("button", { name: "Надіслати заявку" }));
  const failure = await canvas.findByRole("group", { name: "Заявка не надіслалась" }, { timeout: 3000 });
  await waitFor(() => expect(failure).toHaveFocus());
  // Введене лишилось у формі.
  await expect(canvas.getByLabelText("Ім’я")).toHaveValue("Олена");
};

/** Збій: над формою повідомлення з запасною поштою, введене лишається, фокус на повідомленні. */
export const Failure: Story = { args: { simulateFailure: true, defaultValues: filled }, play: sendFilled };

/** Успіх: повідомлення замість форми, фокус на ньому, посилання на /work у тій самій вкладці. */
export const Success: Story = {
  args: { defaultValues: filled },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Надіслати заявку" }));
    const success = await canvas.findByRole("group", { name: "Дякую, заявку отримала" }, { timeout: 3000 });
    await waitFor(() => expect(success).toHaveFocus());
    const link = canvas.getByRole("link", { name: "Поки чекаєте – подивіться мої роботи" });
    await expect(link).toHaveAttribute("href", "/work");
    await expect(link).not.toHaveAttribute("target");
  },
};

export const SuccessDark: Story = { ...Success, globals: { theme: "dark" } };

export const FailureDark: Story = { ...Failure, globals: { theme: "dark" } };

export const ErrorsDark: Story = { ...Errors, globals: { theme: "dark" } };

export const OneErrorDark: Story = { ...OneError, globals: { theme: "dark" } };
