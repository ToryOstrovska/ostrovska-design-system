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

/**
 * Стан hover: заливка й межа змінюються плавно, 150 мс (`--duration-fast`), лише CSS. Кнопка не підіймається.
 * Із «зменшити рух» — так само: зміна кольору не є рухом. Тут стан показано примусово класами, щоб було видно
 * без миші; справжній hover — наведи курсор на кнопку у Playground.
 */
export const Hover: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-4">
      <Button {...args} variant="primary" className="bg-action/85 border-action/85">
        Написати мені
      </Button>
      <Button {...args} variant="secondary" className="bg-ink/5 border-ink">
        Дивитись кейси
      </Button>
    </div>
  ),
};

/**
 * Стан focus (з клавіатури): контур `accent` 2 px з відступом 2 px. Зʼявляється одразу, без переходу: людина має бачити,
 * де вона, без затримки. Показано примусово; справжній фокус — натисни Tab у Playground.
 */
export const Focus: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-4">
      <Button {...args} variant="primary" className="outline-2 outline-offset-2 outline-accent">
        Написати мені
      </Button>
      <Button {...args} variant="secondary" className="outline-2 outline-offset-2 outline-accent">
        Дивитись кейси
      </Button>
    </div>
  ),
};

/**
 * Стан active (натискання): `scale` 1 → 0.98 за 150 мс (`--duration-fast`) і так само назад. Із «зменшити рух» кнопка
 * не стискається, вимкнена й loading — теж ні. Показано примусово (`scale-98`); справжнє натискання — затисни кнопку мишею у Playground.
 */
export const Active: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-4">
      <Button {...args} variant="primary" className="scale-98">
        Написати мені
      </Button>
      <Button {...args} variant="secondary" className="scale-98">
        Дивитись кейси
      </Button>
    </div>
  ),
};

/** Стрілка в кнопці-посиланні зсувається вправо на 2 px при наведенні (лише пристрої з hover) і при фокусі з клавіатури. */
export const WithArrow: Story = {
  args: { children: undefined, href: "https://www.behance.net/viktoriiaostrovska", variant: "secondary" },
  render: (args) => (
    <Button {...args}>
      Мої кейси на Behance <span aria-hidden="true" className="arrow-nudge">↗</span>
    </Button>
  ),
};
