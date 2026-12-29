import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { InfoCard } from "./InfoCard";

const meta = {
  title: "Components/InfoCard",
  component: InfoCard,
  argTypes: {
    number: { control: "text", description: "Номер пункту, наприклад 01. Порожньо — без номера" },
    title: { control: "text", description: "Заголовок картки" },
    text: { control: "text", description: "Текст картки, не обрізається" },
    headingLevel: { control: "select", options: [2, 3], description: "Рівень заголовка" },
    className: { control: false },
  },
  args: {
    number: "01",
    title: "Спершу розбираюся, навіщо",
    text:
      "Не малюю екран, поки не зрозумію, для кого він і яку задачу вирішує. " +
      "Немає бюджету на тести? Читаю відгуки покупців і сайти конкурентів.",
    headingLevel: 3,
  },
  // Картка стоїть на секції з фоном surface у колонці сітки з трьох колонок, як на головній.
  decorators: [
    (Story) => (
      <div className="grid grid-cols-3 gap-6 bg-surface p-8">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof InfoCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** Без номера, як «З чим допомагаю» на головній. */
export const WithoutNumber: Story = {
  name: "Без номера",
  args: {
    number: undefined,
    title: "Сайт або застосунок для магазину",
    text:
      "Від дослідження покупців до клікабельного прототипу: каталог, картка товару, кошик " +
      "і оформлення замовлення з телефона.",
  },
};
