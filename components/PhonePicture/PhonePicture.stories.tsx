import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import wide from "@/src/assets/about-page.jpg";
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
    src: wide.src,
    width: wide.width,
    height: wide.height,
    alt: "Приклад картинки",
    sizes: "100vw",
    className: "h-auto w-full rounded-field",
    phone: { src: wide.src, width: 600, height: 600 },
  },
} satisfies Meta<typeof PhonePicture>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
