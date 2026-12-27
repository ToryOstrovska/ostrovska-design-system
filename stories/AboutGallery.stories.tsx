import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { AboutGallery } from "@/src/components/sections/AboutGallery";
import { at, viewports } from "./viewports";

/**
 * Фото-поляроїди «Поза роботою» на /about. До 1024 – стосик лицем догори: клік, свайп, лапки.
 * З 1024 – стосик сорочкою догори: клік відкриває наступне фото, клік по відкритому – на весь екран.
 */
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
export const W1024Light: Story = { name: "1024 · світла", globals: at("w1024", "light") };
export const W1440Light: Story = { name: "1440 · світла", globals: at("w1440", "light") };
export const W1440Opened: Story = { name: "1440 · відкрито 6 з 8", args: { defaultOpened: 6 }, globals: at("w1440", "light") };
export const W1440Done: Story = { name: "1440 · відкрито всі", args: { defaultOpened: 8 }, globals: at("w1440", "light") };
export const W375Dark: Story = { name: "375 · темна", globals: at("w375", "dark") };
export const W1440Dark: Story = { name: "1440 · темна", globals: at("w1440", "dark") };
