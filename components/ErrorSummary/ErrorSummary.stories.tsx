import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FormField } from "../FormField/FormField";
import { ErrorSummary } from "./ErrorSummary";

const errors = [
  { fieldId: "summary-name", message: "Введіть імʼя" },
  { fieldId: "summary-email", message: "Введіть свою пошту" },
  { fieldId: "summary-message", message: "Напишіть, з чим вам допомогти" },
];

const meta = {
  title: "Components/ErrorSummary",
  component: ErrorSummary,
  argTypes: {
    title: { control: "text", description: "Заголовок зведення" },
    errors: { control: "object", description: "Помилки: id поля і текст" },
    headingLevel: { control: "select", options: [2, 3], description: "Рівень заголовка" },
    ref: { control: false },
    className: { control: false },
  },
  args: { title: "Перевірте форму", errors, headingLevel: 3 },
  // Поля під зведенням — щоб посилання мали куди ставити фокус.
  render: (args) => (
    <div className="flex max-w-form flex-col gap-6 bg-surface p-8">
      <ErrorSummary {...args} />
      <FormField id="summary-name" label="Імʼя" error errorMessage="Введіть імʼя" />
      <FormField id="summary-email" label="Ваша пошта" type="email" error errorMessage="Введіть свою пошту" />
      <FormField id="summary-message" label="Повідомлення" multiline error errorMessage="Напишіть, з чим вам допомогти" />
    </div>
  ),
} satisfies Meta<typeof ErrorSummary>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Dark: Story = { globals: { theme: "dark" } };
