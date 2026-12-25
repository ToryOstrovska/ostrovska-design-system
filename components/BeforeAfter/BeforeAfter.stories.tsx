import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import after from "@/src/assets/about-page.jpg";
import before from "@/src/assets/about.jpg";
import { BeforeAfter } from "./BeforeAfter";

const meta = {
  title: "Components/BeforeAfter",
  component: BeforeAfter,
  argTypes: {
    beforeLabel: { control: "text", description: "Мітка зліва" },
    afterLabel: { control: "text", description: "Мітка справа" },
    before: { control: false },
    after: { control: false },
    width: { control: "number", description: "Ширина картинок: разом із висотою задає пропорцію" },
    height: { control: "number", description: "Висота картинок" },
    sizes: { control: false },
  },
  args: {
    before: { src: before.src, alt: "Приклад картинки «було»" },
    after: { src: after.src, alt: "Приклад картинки «стало»" },
    beforeLabel: "Було",
    afterLabel: "Стало",
    width: 1680,
    height: 1050,
    sizes: "836px",
  },
  decorators: [
    (Story) => (
      <div className="rounded-field bg-tint-blue p-3 md:p-8">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof BeforeAfter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
