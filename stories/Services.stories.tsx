import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Services } from "@/src/components/sections/Services";
import { at, viewports } from "./viewports";

/**
 * «З чим допомагаю» на головній: велика картка, три малі й заклик із кнопкою. Картки не клікабельні.
 * З 1024 заклик стоїть під заголовком, до 1024 — під картками.
 */
const meta = {
  title: "Sections/Services",
  component: Services,
  parameters: { layout: "fullscreen", viewport: { options: viewports } },
} satisfies Meta<typeof Services>;

export default meta;
type Story = StoryObj<typeof meta>;

export const W375Dark: Story = { name: "375 · темна", globals: at("w375", "dark") };
export const W768Light: Story = { name: "768 · світла", globals: at("w768", "light") };
export const W1024Light: Story = { name: "1024 · світла", globals: at("w1024", "light") };
export const W1440Light: Story = { name: "1440 · світла", globals: at("w1440", "light") };
export const W1440Dark: Story = { name: "1440 · темна", globals: at("w1440", "dark") };
