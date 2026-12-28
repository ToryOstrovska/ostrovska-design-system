import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import Image from "next/image";
import { screenshot } from "@/stories/placeholder";
import { FullscreenView } from "./FullscreenView";

const screen = screenshot();
const picture = <Image {...screen} alt="Приклад картинки" sizes="100vw" className="h-auto w-full rounded-field" />;

const meta = {
  title: "Components/FullscreenView",
  component: FullscreenView,
  argTypes: {
    label: { control: "text", description: "Що відкривається: для скрінрідера" },
    openOnClick: { control: "boolean", description: "Клік по картинці теж відкриває" },
    ratio: { control: "number", description: "Ширина / висота" },
    trigger: { control: "inline-radio", options: ["button", "picture"], description: "Що відкриває: кнопка під вмістом чи сама картинка" },
    caption: { control: false },
    children: { control: false },
    content: { control: false },
  },
  args: {
    label: "приклад картинки",
    openOnClick: true,
    ratio: screen.width / screen.height,
    children: picture,
    content: picture,
  },
} satisfies Meta<typeof FullscreenView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** Відкриває сама картинка, видима кнопка — лише до 768 px. */
export const PictureTrigger: Story = {
  args: { trigger: "picture", caption: <p className="mt-3 text-body text-ink-muted">Підпис під картинкою.</p> },
};
