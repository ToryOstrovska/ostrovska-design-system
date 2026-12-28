import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import cover from "@/src/assets/about-page.jpg";
import { CaseHeader } from "@/src/components/sections/CaseHeader";
import { at, viewports } from "./viewports";

/** Шапка сторінки кейсу (`/work/[slug]`). На сайті всі значення — з Keystatic, тут — приклад. */
const meta = {
  title: "Sections/CaseHeader",
  component: CaseHeader,
  parameters: { layout: "fullscreen", viewport: { options: viewports } },
  argTypes: { tint: { control: "select", options: ["bg-tint-blue", "bg-tint-green", "bg-tint-cream"] } },
  args: {
    section: { label: "Роботи", href: "/work" },
    title: "Назва кейсу",
    kicker: "Кейс · Концепція сайту · 2026",
    summary: "Одне-два речення про те, що це за проєкт і для кого.",
    facts: [
      { label: "Роль", value: "UX/UI-дизайнерка" },
      { label: "Команда", value: "Соло" },
      { label: "Платформа", value: "Адаптивний веб" },
      { label: "Період", value: "4 тижні" },
      { label: "Статус", value: "Концепція" },
    ],
    cover: {
      desktop: { src: cover.src, alt: "Приклад екрана компʼютера" },
      phone: { src: cover.src, alt: "Приклад екрана телефона" },
    },
    alt: "Приклад обкладинки",
    tint: "bg-tint-blue",
  },
  decorators: [
    (Story) => (
      <div className="bg-canvas p-4 text-ink md:p-8">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof CaseHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const W375Light: Story = { name: "375 · світла", globals: at("w375", "light") };
export const W375Dark: Story = { name: "375 · темна", globals: at("w375", "dark") };
export const W768Light: Story = { name: "768 · світла", globals: at("w768", "light") };
export const W1440Light: Story = { name: "1440 · світла", globals: at("w1440", "light") };
export const W1440Dark: Story = { name: "1440 · темна", globals: at("w1440", "dark") };
export const Automation: Story = {
  name: "Автоматизація: сцена й рядок під нею",
  args: {
    section: { label: "Автоматизації", href: "/automation" },
    cover: undefined,
    scene: { day: { wide: cover.src }, night: { wide: cover.src } },
    note: "Клієнт вигаданий, заявки тестові.",
  },
};
