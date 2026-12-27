import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { NotFoundPage as NotFound } from "@/src/components/sections/NotFoundPage";
import Play from "@/app/(site)/play/page";
import { StatusPage } from "@/src/components/sections/StatusPage";
import { at, viewports } from "./viewports";

/**
 * Службова сторінка: стікер Тоші з бульбашкою, великий заголовок, текст і кнопки на всю ширину блоку
 * (`sticker`, `stickerAlt`, `bubble`, `title`, `text`, `actions`).
 * Історії показують вміст справжніх сторінок: 404 (`NotFoundPage`) і «Скоро» (`app/play/page.tsx`).
 * Шапку й футер сайт додає в `app/SiteShell.tsx`.
 */
const meta = {
  title: "Sections/StatusPage",
  component: StatusPage,
  parameters: { layout: "fullscreen", viewport: { options: viewports }, controls: { disable: true } },
  decorators: [
    (Story) => (
      <div className="flex min-h-dvh flex-col">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof StatusPage>;

export default meta;
type Story = Omit<StoryObj<typeof meta>, "args">;

const notFound = () => <NotFound />;
const play = () => <Play />;

export const NotFound375Light: Story = { name: "404 · 375 · світла", render: notFound, globals: at("w375", "light") };
export const NotFound375Dark: Story = { name: "404 · 375 · темна", render: notFound, globals: at("w375", "dark") };
export const NotFound768Light: Story = { name: "404 · 768 · світла", render: notFound, globals: at("w768", "light") };
export const NotFound768Dark: Story = { name: "404 · 768 · темна", render: notFound, globals: at("w768", "dark") };
export const NotFound1440Light: Story = { name: "404 · 1440 · світла", render: notFound, globals: at("w1440", "light") };
export const NotFound1440Dark: Story = { name: "404 · 1440 · темна", render: notFound, globals: at("w1440", "dark") };

export const Soon375Light: Story = { name: "Скоро · 375 · світла", render: play, globals: at("w375", "light") };
export const Soon375Dark: Story = { name: "Скоро · 375 · темна", render: play, globals: at("w375", "dark") };
export const Soon768Light: Story = { name: "Скоро · 768 · світла", render: play, globals: at("w768", "light") };
export const Soon768Dark: Story = { name: "Скоро · 768 · темна", render: play, globals: at("w768", "dark") };
export const Soon1440Light: Story = { name: "Скоро · 1440 · світла", render: play, globals: at("w1440", "light") };
export const Soon1440Dark: Story = { name: "Скоро · 1440 · темна", render: play, globals: at("w1440", "dark") };
