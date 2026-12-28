import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import cover from "@/src/assets/about-page.jpg";
import { WorkArcade, type ArcadeCase } from "@/src/components/sections/WorkArcade";
import { AutomationNote } from "@/src/components/sections/WorkLink";
import { at, viewports } from "./viewports";

const item = (title: string, slug: string, tint: string, withScene = true): ArcadeCase => ({
  title,
  href: `/work/${slug}`,
  summary: "Одне-два речення про те, що це за проєкт, для кого він і що змінилося для людей.",
  role: "UX/UI-дизайнерка",
  details: ["2026", "Лендинг", "UX-дослідження"],
  scene: withScene ? { day: { wide: cover.src }, night: { wide: cover.src } } : undefined,
  cover: {
    desktop: { src: cover.src, alt: "Приклад екрана компʼютера" },
    phone: { src: cover.src, alt: "Приклад екрана телефона" },
  },
  alt: "Приклад обкладинки",
  tint,
  coverColor: tint.replace("tint", "cover"),
});

/** «Мої роботи», сторінка /work: «Ігровий автомат». На сайті кейси — з Keystatic, тут — приклад. */
const meta = {
  title: "Sections/WorkArcade",
  component: WorkArcade,
  parameters: { layout: "fullscreen", viewport: { options: viewports } },
  args: {
    title: "Мої роботи",
    cases: [
      item("Перший кейс", "one", "bg-tint-blue"),
      item("Другий кейс", "two", "bg-tint-green"),
      item("Третій кейс із довгою назвою, без обкладинки-сцени", "three", "bg-tint-cream", false),
    ],
  },
  decorators: [
    (Story) => (
      <div className="bg-grid py-8 text-ink">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof WorkArcade>;

export default meta;
type Story = StoryObj<typeof meta>;

export const W375Light: Story = { name: "375 · світла", globals: at("w375", "light") };
export const W375Dark: Story = { name: "375 · темна", globals: at("w375", "dark") };
export const W768Light: Story = { name: "768 · світла", globals: at("w768", "light") };
export const W1440Light: Story = { name: "1440 · світла", globals: at("w1440", "light") };
export const W1440Dark: Story = { name: "1440 · темна", globals: at("w1440", "dark") };
export const WithNote: Story = {
  name: "Із посиланням на «Мої автоматизації»",
  globals: at("w1440", "light"),
  args: { note: <AutomationNote /> },
};
export const Empty: Story = { name: "Кейсів ще немає", globals: at("w1440", "light"), args: { cases: [] } };
