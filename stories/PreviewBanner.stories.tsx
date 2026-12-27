import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { PreviewBanner } from "@/src/components/sections/PreviewBanner";
import { at, viewports } from "./viewports";

/**
 * Плашка вгорі кейсу в режимі превʼю чернетки: гілка й кнопка «Вийти з превʼю» (docs/work.md, «Превʼю чернеток»).
 * Написи — у `lib/preview-text.ts`.
 */
const meta = {
  title: "Sections/PreviewBanner",
  component: PreviewBanner,
  args: { branch: "main" },
  parameters: { layout: "fullscreen", viewport: { options: viewports } },
} satisfies Meta<typeof PreviewBanner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const W375Light: Story = { name: "375 · світла", globals: at("w375", "light") };
export const W375Dark: Story = { name: "375 · темна", globals: at("w375", "dark") };
export const W1440Light: Story = { name: "1440 · світла", globals: at("w1440", "light") };
export const W1440Dark: Story = { name: "1440 · темна", globals: at("w1440", "dark") };
