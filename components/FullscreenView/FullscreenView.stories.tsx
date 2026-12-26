import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import Image from "next/image";
import photo from "@/src/assets/about-page.jpg";
import { FullscreenView } from "./FullscreenView";

const picture = <Image src={photo} alt="Приклад картинки" sizes="100vw" className="h-auto w-full rounded-field" />;

const meta = {
  title: "Components/FullscreenView",
  component: FullscreenView,
  argTypes: {
    label: { control: "text", description: "Що відкривається: для скрінрідера" },
    openOnClick: { control: "boolean", description: "Клік по картинці теж відкриває" },
    ratio: { control: "number", description: "Ширина / висота" },
    children: { control: false },
    content: { control: false },
  },
  args: {
    label: "приклад картинки",
    openOnClick: true,
    ratio: photo.width / photo.height,
    children: picture,
    content: picture,
  },
} satisfies Meta<typeof FullscreenView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
