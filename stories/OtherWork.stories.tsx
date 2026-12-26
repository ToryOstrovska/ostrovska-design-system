import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import cover from "@/src/assets/about-page.jpg";
import { OtherWork, type OtherWorkItem } from "@/src/components/sections/OtherWork";
import { at, viewports } from "./viewports";

const item = (title: string, slug: string, tint: string, withScene = true): OtherWorkItem => ({
  title,
  summary: "Одне-два речення про те, що це за проєкт і для кого.",
  href: `/work/${slug}`,
  scene: withScene ? { day: { wide: cover.src }, night: { wide: cover.src } } : undefined,
  cover: {
    desktop: { src: cover.src, alt: "Приклад екрана компʼютера" },
    phone: { src: cover.src, alt: "Приклад екрана телефона" },
  },
  tint,
});

/** Блок «Інші роботи» в кінці сторінки кейсу. На сайті всі значення — з Keystatic, тут — приклад: друга картка без обкладинки-сцени. */
const meta = {
  title: "Sections/OtherWork",
  component: OtherWork,
  parameters: { layout: "fullscreen", viewport: { options: viewports } },
  args: {
    items: [item("Кейс зі сценою", "one", "bg-tint-green"), item("Кейс без сцени", "two", "bg-tint-cream", false)],
  },
  decorators: [
    (Story) => (
      <div className="bg-canvas p-4 text-ink md:p-8">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof OtherWork>;

export default meta;
type Story = StoryObj<typeof meta>;

export const W375Light: Story = { name: "375 · світла", globals: at("w375", "light") };
export const W375Dark: Story = { name: "375 · темна", globals: at("w375", "dark") };
export const W768Light: Story = { name: "768 · світла", globals: at("w768", "light") };
export const W1440Light: Story = { name: "1440 · світла", globals: at("w1440", "light") };
export const W1440Dark: Story = { name: "1440 · темна", globals: at("w1440", "dark") };
