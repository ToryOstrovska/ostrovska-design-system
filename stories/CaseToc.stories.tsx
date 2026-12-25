import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { CaseToc } from "@/src/components/sections/CaseToc";
import { at, viewports } from "./viewports";

const items = ["Коротко", "Завдання", "Дослідження", "Рішення", "Результат"].map((title, index) => ({
  id: `rozdil-${index + 1}`,
  title,
}));

/** Зміст кейсу: до `lg` — згорнутий рядок, з `lg` — липка колонка з активним розділом. Прокрутіть історію. */
const meta = {
  title: "Sections/CaseToc",
  component: CaseToc,
  parameters: { layout: "fullscreen", viewport: { options: viewports }, controls: { disable: true } },
  args: { items },
  decorators: [
    (Story) => (
      <div className="flex flex-col gap-8 bg-canvas p-4 text-ink lg:flex-row lg:p-8">
        <div className="lg:w-44 lg:shrink-0">
          <Story />
        </div>
        <div className="flex flex-1 flex-col gap-8">
          {items.map(({ id, title }) => (
            <section key={id} id={id} className="min-h-dvh rounded-field bg-tint-blue p-6">
              <h2 className="font-hand text-heading font-bold">{title}</h2>
            </section>
          ))}
        </div>
      </div>
    ),
  ],
} satisfies Meta<typeof CaseToc>;

export default meta;
type Story = StoryObj<typeof meta>;

export const W375Light: Story = { name: "375 · світла", globals: at("w375", "light") };
export const W375Dark: Story = { name: "375 · темна", globals: at("w375", "dark") };
export const W1440Light: Story = { name: "1440 · світла", globals: at("w1440", "light") };
export const W1440Dark: Story = { name: "1440 · темна", globals: at("w1440", "dark") };
