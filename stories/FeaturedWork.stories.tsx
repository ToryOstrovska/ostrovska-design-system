import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import cover from "@/src/assets/about-page.jpg";
import type { CaseCardData } from "@/src/components/sections/CaseCover";
import { FeaturedWork } from "@/src/components/sections/FeaturedWork";
import { at, viewports } from "./viewports";

const item = (title: string, slug: string, tint: string, withScene = true): CaseCardData => ({
  title,
  href: `/work/${slug}`,
  summary: "Одне-два речення про те, що це за проєкт, для кого він і що змінилося для людей.",
  scene: withScene ? { day: { wide: cover.src }, night: { wide: cover.src } } : undefined,
  cover: {
    desktop: { src: cover.src, alt: "Приклад екрана компʼютера" },
    phone: { src: cover.src, alt: "Приклад екрана телефона" },
  },
  tint,
});

/** «Мої роботи» на головній. На сайті кейси – з Keystatic, тут – приклад: друга картка без обкладинки-сцени. */
const meta = {
  title: "Sections/FeaturedWork",
  component: FeaturedWork,
  parameters: { layout: "fullscreen", viewport: { options: viewports } },
  args: { cases: [item("Перший кейс", "one", "bg-tint-blue"), item("Другий кейс", "two", "bg-tint-green", false)] },
} satisfies Meta<typeof FeaturedWork>;

export default meta;
type Story = StoryObj<typeof meta>;

export const W375Light: Story = { name: "375 · світла", globals: at("w375", "light") };
export const W768Dark: Story = { name: "768 · темна", globals: at("w768", "dark") };
export const W1440Light: Story = { name: "1440 · світла", globals: at("w1440", "light") };
export const W1440Dark: Story = { name: "1440 · темна", globals: at("w1440", "dark") };
