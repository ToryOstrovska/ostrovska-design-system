import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { YearStickers } from "@/src/components/sections/YearStickers";
import { at, viewports } from "./viewports";

const text = "Два-три речення про те, що сталося цього року і чого це мене навчило.";

/** Стікери з роками на /about, «Мій шлях»: вкладки з описом вибраного року. Тексти тут – приклад. */
const meta = {
  title: "Sections/YearStickers",
  component: YearStickers,
  parameters: { layout: "fullscreen", viewport: { options: viewports } },
  args: {
    label: "Роки",
    steps: [
      { label: "До 2022", note: "підтримка", title: "Перший опис", text },
      { label: "2022", note: "переїзд", title: "Другий опис", text },
      { label: "2026", note: "дизайн", title: "Третій опис", text },
    ],
  },
  decorators: [
    (Story) => (
      <div className="bg-grid p-4 text-ink md:p-8">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof YearStickers>;

export default meta;
type Story = StoryObj<typeof meta>;

export const W375Light: Story = { name: "375 · світла", globals: at("w375", "light") };
export const W375Dark: Story = { name: "375 · темна", globals: at("w375", "dark") };
export const W768Light: Story = { name: "768 · світла", globals: at("w768", "light") };
export const W1440Light: Story = { name: "1440 · світла", globals: at("w1440", "light") };
export const W1440Dark: Story = { name: "1440 · темна", globals: at("w1440", "dark") };
export const First: Story = { name: "Відкрито перший рік", globals: at("w1440", "light"), args: { defaultIndex: 0 } };
