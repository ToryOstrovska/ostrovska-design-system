import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { screenshot } from "@/stories/placeholder";
import { PhonePicture } from "./PhonePicture";

const meta = {
  title: "Components/PhonePicture",
  component: PhonePicture,
  argTypes: {
    src: { control: false },
    phone: { control: "object", description: "Кадр до 768 px" },
    alt: { control: "text", description: "Що зображено, спільне для обох кадрів" },
  },
  args: {
    ...screenshot(),
    alt: "Приклад картинки",
    sizes: "100vw",
    className: "h-auto w-full rounded-field",
    phone: screenshot(600, 600),
  },
} satisfies Meta<typeof PhonePicture>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
