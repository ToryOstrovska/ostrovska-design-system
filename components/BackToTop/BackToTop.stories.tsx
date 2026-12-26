import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { BackToTop } from "./BackToTop";

const meta = {
  title: "Components/BackToTop",
  component: BackToTop,
  parameters: { layout: "fullscreen" },
  decorators: [
    (Story) => (
      <div className="bg-canvas text-ink">
        <div className="flex flex-col gap-6 p-6">
          {["Перший екран: кнопки ще немає", "Другий екран: кнопка внизу справа", "Третій екран"].map((text) => (
            <p key={text} className="min-h-dvh rounded-card bg-tint-blue p-6 text-lead">
              {text}
            </p>
          ))}
        </div>
        <Story />
        <p className="bg-ink p-8 text-canvas">Футер: кнопка спиняється над ним</p>
      </div>
    ),
  ],
} satisfies Meta<typeof BackToTop>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Прокрутіть історію вниз. */
export const Playground: Story = {};
