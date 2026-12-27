import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Footer } from "@/src/components/sections/Footer";
import { at, viewports } from "./viewports";

/**
 * Футер сторінки (секція сайту, не компонент системи). З грою — бульбашка «Лисичка-бігунка»
 * з посиланням на /play; без гри — для самої сторінки /play.
 * Під соцмережами — посилання на сторінки «Роботи», «Про мене», «Контакти», «Правова інформація (Impressum)» і «Політика конфіденційності»: 48 px до `lg`, 24 — далі.
 * На 360 і 375 юридичні сторінки стоять одна під одною, на 768 — другим рядком, з 1024 — усе в один рядок.
 */
const meta = {
  title: "Sections/Footer",
  component: Footer,
  parameters: {
    layout: "fullscreen",
    viewport: { options: viewports },
    nextjs: { appDirectory: true, navigation: { pathname: "/" } },
  },
  argTypes: { showGame: { control: "boolean", description: "Бульбашка гри з посиланням на /play" } },
  args: { showGame: true },
  decorators: [
    (Story) => (
      <div className="bg-canvas pt-8">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const GameLight: Story = { name: "З грою · світла", globals: at("w1440", "light") };
export const GameDark: Story = { name: "З грою · темна", globals: at("w1440", "dark") };
export const PageLinksPhone: Story = { name: "Посилання на сторінки · 375", globals: at("w375", "light") };
export const PageLinksTablet: Story = { name: "Посилання на сторінки · 768", globals: at("w768", "light") };
export const NoGameLight: Story = { name: "Без гри · світла", args: { showGame: false }, globals: at("w1440", "light") };
export const NoGameDark: Story = { name: "Без гри · темна", args: { showGame: false }, globals: at("w1440", "dark") };
