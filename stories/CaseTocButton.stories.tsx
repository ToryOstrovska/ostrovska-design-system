import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { CaseToc } from "@/src/components/sections/CaseToc";
import { CaseTocButton } from "@/src/components/sections/CaseTocButton";
import { at, viewports } from "./viewports";

const items = ["Коротко", "Завдання", "Дослідження", "Рішення", "Результат"].map((title, index) => ({
  id: `rozdil-${index + 1}`,
  title,
}));

/** Плаваюча кнопка кейсу: до `lg` — «Зміст» з панеллю знизу, після розділів — «Нагору»; з `lg` — «↑», коли змісту вже немає. Прокрутіть історію. */
const meta = {
  title: "Sections/CaseTocButton",
  component: CaseTocButton,
  parameters: { layout: "fullscreen", viewport: { options: viewports }, controls: { disable: true } },
  args: { items },
  decorators: [
    (Story) => (
      <div className="bg-canvas text-ink">
        <div className="flex flex-col gap-8 p-4 lg:p-8">
          <div data-toc-end="" className="flex flex-col gap-8 lg:flex-row">
            <div className="lg:w-44 lg:shrink-0">
              <CaseToc items={items} />
            </div>
            <div className="flex flex-1 flex-col gap-8">
              {items.map(({ id, title }) => (
                <section key={id} id={id} tabIndex={-1} className="min-h-dvh rounded-field bg-tint-blue p-6 outline-none">
                  <h2 className="font-hand text-heading font-bold">{title}</h2>
                </section>
              ))}
            </div>
          </div>
          <p className="min-h-dvh">Інші роботи</p>
        </div>
        <Story />
        <p className="bg-ink p-8 text-canvas">Футер</p>
      </div>
    ),
  ],
} satisfies Meta<typeof CaseTocButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const W375Light: Story = { name: "375 · світла", globals: at("w375", "light") };
export const W375Dark: Story = { name: "375 · темна", globals: at("w375", "dark") };
export const W1440Light: Story = { name: "1440 · світла", globals: at("w1440", "light") };
export const W1440Dark: Story = { name: "1440 · темна", globals: at("w1440", "dark") };
