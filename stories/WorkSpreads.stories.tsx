import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import cover from "@/src/assets/about-page.jpg";
import { WorkSpreads, type WorkSpread } from "@/src/components/sections/WorkSpreads";
import { at, viewports } from "./viewports";

const spread = (title: string, slug: string, tint: string): WorkSpread => ({
  title,
  href: `/work/${slug}`,
  summary: "Одне-два речення про те, що це за проєкт і для кого.",
  tags: ["Лендинг", "UX-дослідження", "UX/UI"],
  note: "коротка примітка від руки",
  meta: "UX/UI-дизайнерка · 2026",
  cover: {
    desktop: { src: cover.src, alt: "Приклад екрана компʼютера" },
    phone: { src: cover.src, alt: "Приклад екрана телефона" },
  },
  tint,
});

/** «Мої роботи», сторінка /work: розвороти скетчбука. На сайті кейси — з Keystatic, тут — приклад. */
const meta = {
  title: "Sections/WorkSpreads",
  component: WorkSpreads,
  parameters: { layout: "fullscreen", viewport: { options: viewports } },
  args: {
    spreads: [
      spread("Перший кейс", "one", "bg-tint-blue"),
      { ...spread("Другий кейс · без примітки", "two", "bg-tint-green"), note: undefined },
      spread("Третій кейс", "three", "bg-tint-cream"),
    ],
  },
  decorators: [
    (Story) => (
      <div className="bg-grid py-8 text-ink">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof WorkSpreads>;

export default meta;
type Story = StoryObj<typeof meta>;

export const W375Light: Story = { name: "375 · світла", globals: at("w375", "light") };
export const W375Dark: Story = { name: "375 · темна", globals: at("w375", "dark") };
export const W768Light: Story = { name: "768 · світла", globals: at("w768", "light") };
export const W1440Light: Story = { name: "1440 · світла", globals: at("w1440", "light") };
export const W1440Dark: Story = { name: "1440 · темна", globals: at("w1440", "dark") };
export const One: Story = {
  name: "Один кейс · без лапок",
  globals: at("w1440", "light"),
  args: { spreads: [spread("Єдиний кейс", "one", "bg-tint-blue")] },
};
export const Empty: Story = { name: "Кейсів ще немає", globals: at("w1440", "light"), args: { spreads: [] } };
