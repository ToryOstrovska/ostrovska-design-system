import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { AboutGallery } from "@/src/components/sections/AboutGallery";
import { at, viewports } from "./viewports";

/** Фото-поляроїди «Поза роботою» на /about. Клік відкриває фото на весь екран. */
const meta = {
  title: "Sections/AboutGallery",
  component: AboutGallery,
  parameters: { layout: "fullscreen", viewport: { options: viewports } },
  decorators: [
    (Story) => (
      <div className="bg-grid p-4 text-ink md:p-8">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof AboutGallery>;

export default meta;
type Story = StoryObj<typeof meta>;

export const W375Light: Story = { name: "375 · світла", globals: at("w375", "light") };
export const W768Light: Story = { name: "768 · світла", globals: at("w768", "light") };
export const W1440Light: Story = { name: "1440 · світла", globals: at("w1440", "light") };
export const W1440Dark: Story = { name: "1440 · темна", globals: at("w1440", "dark") };
