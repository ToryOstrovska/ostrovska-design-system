import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Navigation } from "./Navigation";

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  // Вигляд на 375 (без імені, логотип 76) і 768 (з іменем, логотип 80) — через Viewport у тулбарі.
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Шапка: логотип-лисичка (76 px на 375, 80 px з md), імʼя з md, меню з lg, перемикач теми, бургер до lg. " +
          "Ширину перевіряй кнопкою Viewport у тулбарі.",
      },
    },
  },
  // Під шапкою — текст-заглушка сторінки: видно, що відкрите меню лягає поверх нього, а не зсуває вниз.
  decorators: [
    (Story) => (
      <div className="min-h-80 bg-canvas">
        <Story />
        <p className="p-4 text-body text-ink-muted">
          Тут починається контент сторінки. Відкрите меню на вузькому екрані лягає поверх цього тексту.
        </p>
      </div>
    ),
  ],
  argTypes: {
    current: {
      control: "select",
      options: [undefined, "services", "about", "process", "contact"],
      labels: {
        undefined: "жоден",
        services: "Послуги",
        about: "Про мене",
        process: "Як я працюю (лише в мобільному меню)",
        contact: "Контакти",
      },
      description: "Активний пункт меню",
    },
    className: { table: { disable: true } },
  },
  args: {
    current: "services",
  },
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
