import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import cover from "@/src/assets/about-page.jpg";
import { NextCase } from "@/src/components/sections/NextCase";
import { at, viewports } from "./viewports";

/** Картка «Наступний кейс» у кінці сторінки кейсу. На сайті всі значення — з Keystatic, тут — приклад. */
const meta = {
  title: "Sections/NextCase",
  component: NextCase,
  parameters: { layout: "fullscreen", viewport: { options: viewports } },
  argTypes: { tint: { control: "select", options: ["bg-tint-blue", "bg-tint-green", "bg-tint-cream"] } },
  args: {
    title: "Назва кейсу",
    summary: "Одне-два речення про те, що це за проєкт і для кого.",
    href: "/work/fox-shop",
    cover: {
      desktop: { src: cover.src, alt: "Приклад екрана компʼютера" },
      phone: { src: cover.src, alt: "Приклад екрана телефона" },
    },
    tint: "bg-tint-green",
  },
  decorators: [
    (Story) => (
      <div className="bg-canvas p-4 text-ink md:p-8">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof NextCase>;

export default meta;
type Story = StoryObj<typeof meta>;

export const W375Light: Story = { name: "375 · світла", globals: at("w375", "light") };
export const W375Dark: Story = { name: "375 · темна", globals: at("w375", "dark") };
export const W768Light: Story = { name: "768 · світла", globals: at("w768", "light") };
export const W1440Light: Story = { name: "1440 · світла", globals: at("w1440", "light") };
export const W1440Dark: Story = { name: "1440 · темна", globals: at("w1440", "dark") };
