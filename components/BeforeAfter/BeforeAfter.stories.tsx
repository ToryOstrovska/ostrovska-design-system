import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { screenshot } from "@/stories/placeholder";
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
    before: { src: "", alt: "Приклад картинки «було»" },
    after: { src: "", alt: "Приклад картинки «стало»" },
    beforeLabel: "Було",
    afterLabel: "Стало",
    width: 1680,
    height: 1050,
    sizes: "836px",
  },
  // Заглушки малюються під час рендеру: їхні кольори читаються зі стилів сторінки.
  render: ({ before, after, ...args }) => (
    <BeforeAfter
      {...args}
      before={{ ...before, src: screenshot(args.width, args.height, "before").src }}
      after={{ ...after, src: screenshot(args.width, args.height).src }}
    />
  ),
} satisfies Meta<typeof BeforeAfter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
