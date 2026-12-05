import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FormMessage } from "./FormMessage";

const meta = {
  title: "Components/FormMessage",
  component: FormMessage,
  argTypes: {
    tone: { control: "select", options: ["success", "error"], description: "Успіх або збій" },
    title: { control: "text", description: "Заголовок: що сталося" },
    headingLevel: { control: "select", options: [2, 3], description: "Рівень заголовка" },
    children: { control: false },
    ref: { control: false },
    className: { control: false },
  },
  args: {
    tone: "success",
    title: "Дякую, заявку отримала",
    headingLevel: 3,
    children: <p>Відповім на вашу пошту протягом двох робочих днів.</p>,
  },
  decorators: [
    (Story) => (
      <div className="max-w-form bg-surface p-8">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof FormMessage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** Успіх: стоїть замість форми, з посиланням на кейси. */
export const Success: Story = {
  args: {
    children: (
      <>
        <p>Відповім на вашу пошту протягом двох робочих днів.</p>
        <p>
          <a
            href="https://www.behance.net/viktoriiaostrovska"
            target="_blank"
            rel="noopener noreferrer"
            className="text-small font-semibold text-accent decoration-2 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Поки чекаєте — мої кейси на Behance ↗<span className="sr-only"> (відкривається в новій вкладці)</span>
          </a>
        </p>
      </>
    ),
  },
};

/** Збій: стоїть над формою, введене лишається. */
export const Failure: Story = {
  args: {
    tone: "error",
    title: "Заявка не надіслалась",
    children: (
      <p>
        Спробуйте ще раз або напишіть мені на{" "}
        <a href="mailto:viktoriiaostrovskade@gmail.com" className="underline hover:decoration-2">
          viktoriiaostrovskade@gmail.com
        </a>
        . Усе введене лишилось у формі.
      </p>
    ),
  },
};

export const SuccessDark: Story = { ...Success, globals: { theme: "dark" } };
export const FailureDark: Story = { ...Failure, globals: { theme: "dark" } };
