import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import cover from "@/src/assets/about-page.jpg";
import { OtherWork, type OtherWorkItem } from "@/src/components/sections/OtherWork";
import { at, viewports } from "./viewports";

const longSummary =
  "Довший опис: усі слайди однакової висоти, а текст видно повністю, без трьох крапок. Висоту всьому блоку задає найдовший опис із тих, що в ньому є.";

const item = (title: string, slug: string, tint: string, withScene = true): OtherWorkItem => ({
  title,
  summary: slug === "two" ? longSummary : "Одне-два речення про те, що це за проєкт і для кого.",
  href: `/work/${slug}`,
  scene: withScene ? { day: { wide: cover.src }, night: { wide: cover.src } } : undefined,
  cover: {
    desktop: { src: cover.src, alt: "Приклад екрана компʼютера" },
    phone: { src: cover.src, alt: "Приклад екрана телефона" },
  },
  alt: "Приклад обкладинки",
  tint,
  coverColor: tint.replace("tint", "cover"),
  details: ["2026", "Лендинг", "UX-дослідження"],
});

const all = [
  item("Кейс зі сценою", "one", "bg-tint-green"),
  item("Кейс без сцени", "two", "bg-tint-cream", false),
  item("Видавництво з довгою назвою", "three", "bg-tint-blue"),
  item("Четвертий кейс", "four", "bg-tint-green"),
  item("Пʼятий кейс", "five", "bg-tint-cream", false),
];

/**
 * Блок «Інші роботи» в кінці сторінки кейсу: рамка «Ігрового автомата», обкладинка й панель. Два кейси й більше гортаються
 * в ній по одному: свайп, тачпад, мишка, клавіатура, стрілки й лапки. Один кейс – без стрілок і лапок.
 * На сайті всі значення — з Keystatic, тут — приклад.
 */
const meta = {
  title: "Sections/OtherWork",
  component: OtherWork,
  parameters: { layout: "fullscreen", viewport: { options: viewports } },
  args: {
    items: all.slice(0, 3),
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

export const One: Story = { name: "Один кейс · 1440", args: { items: all.slice(0, 1) }, globals: at("w1440", "light") };
export const Two: Story = { name: "Два кейси · 1440", args: { items: all.slice(0, 2) }, globals: at("w1440", "light") };
export const Five: Story = { name: "Пʼять кейсів · 1440", args: { items: all }, globals: at("w1440", "light") };

export const W375Light: Story = { name: "375 · світла", globals: at("w375", "light") };
export const W375Dark: Story = { name: "375 · темна", globals: at("w375", "dark") };
export const W768Light: Story = { name: "768 · світла", globals: at("w768", "light") };
export const W1440Light: Story = { name: "1440 · світла", globals: at("w1440", "light") };
export const W1440Dark: Story = { name: "1440 · темна", globals: at("w1440", "dark") };
