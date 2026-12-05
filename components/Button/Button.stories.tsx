import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./Button";

const meta = {
  title: "Components/Button",
  component: Button,
  argTypes: {
    variant: { control: "select", options: ["primary", "secondary"], description: "Варіант кнопки" },
    size: { control: "select", options: ["md", "lg"], description: "Розмір" },
    disabled: { control: "boolean", description: "Вимкнена (через aria-disabled)" },
    disabledHint: { control: "text", description: "Пояснення під вимкненою кнопкою" },
    loading: { control: "boolean", description: "Стан «надсилається» (aria-busy, натискання ігнорується)" },
    loadingText: { control: "text", description: "Текст під час loading" },
    href: {
      control: "text",
      description: "Адреса (`/about`, `#cases`). З нею — посилання next/link з тим самим виглядом; без неї — кнопка",
    },
    children: { control: "text", description: "Текст кнопки" },
  },
  args: {
    children: "Написати мені",
    variant: "primary",
    size: "md",
    disabled: false,
    disabledHint: "Спершу заповніть усі поля форми",
    loading: false,
    loadingText: "Надсилаю…",
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** Стан Loading: форма надсилається, кнопка пише «Надсилаю…» і не реагує на повторні натискання. */
export const Loading: Story = {
  args: { children: "Надіслати заявку", loading: true, type: "submit" },
};

export const LoadingDark: Story = { ...Loading, globals: { theme: "dark" } };
