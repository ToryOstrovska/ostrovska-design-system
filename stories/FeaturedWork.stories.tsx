import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { CaseCardData } from "@/src/components/sections/CaseCover";
import { FeaturedWork } from "@/src/components/sections/FeaturedWork";
import * as placeholder from "./placeholder";
import { at, viewports } from "./viewports";

const item = (title: string, slug: string, tint: string, withScene = true): CaseCardData => ({
  title,
  href: `/work/${slug}`,
  summary: "Одне-два речення про те, що це за проєкт, для кого він і що змінилося для людей.",
  scene: withScene ? placeholder.scene : undefined,
  cover: placeholder.screens,
  alt: "Приклад обкладинки",
  tint,
  coverColor: tint.replace("tint", "cover"),
});

/**
 * «Мої роботи» на головній: дві картки в рамках «Ігрового автомата» і смуга про автоматизацію з піксельним роботом (декор). На сайті кейси – з Keystatic, тут – приклад.
 * Клітинку на сайті дає обгортка сторінки, спільна з першим екраном.
 */
const meta = {
  title: "Sections/FeaturedWork",
  component: FeaturedWork,
  parameters: { layout: "fullscreen", viewport: { options: viewports } },
  args: { cases: [item("Перший кейс", "one", "bg-tint-blue"), item("Другий кейс", "two", "bg-tint-green", false)] },
  decorators: [
    (Story) => (
      <div className="bg-grid text-ink">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof FeaturedWork>;

export default meta;
type Story = StoryObj<typeof meta>;

export const W375Light: Story = { name: "375 · світла", globals: at("w375", "light") };
export const W768Dark: Story = { name: "768 · темна", globals: at("w768", "dark") };
export const W1440Light: Story = { name: "1440 · світла", globals: at("w1440", "light") };
export const W1440Dark: Story = { name: "1440 · темна", globals: at("w1440", "dark") };
export const ManyCases: Story = { name: "Кейсів більше двох", globals: at("w1440", "light"), args: { total: 3 } };
export const WithAutomation: Story = { name: "Є кейс автоматизації", globals: at("w1440", "light"), args: { automation: true } };
export const NoCases: Story = { name: "Кейсів ще немає", globals: at("w1440", "light"), args: { cases: [], lang: "de" } };
