import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Navigation } from "@/components/Navigation/Navigation";
import { UkTexts } from "@/i18n/uk/provider";
import { langs, type SitePages } from "@/lib/i18n";
import { LanguageSwitch } from "./LanguageSwitch";

/** На сайті перекладів ще немає, тож тут сторінка «Про мене» ніби є трьома мовами. */
const pages: SitePages = { "/about": [...langs] };

const viewports = {
  w375: { name: "375 · телефон", styles: { width: "375px", height: "844px" } },
  w768: { name: "768 · планшет", styles: { width: "768px", height: "1024px" } },
  w1024: { name: "1024 · ноутбук", styles: { width: "1024px", height: "768px" } },
  w1440: { name: "1440 · компʼютер", styles: { width: "1440px", height: "900px" } },
};

const meta = {
  title: "Components/LanguageSwitch",
  component: LanguageSwitch,
  parameters: {
    layout: "fullscreen",
    viewport: { options: viewports },
    nextjs: { appDirectory: true, navigation: { pathname: "/about" } },
  },
  argTypes: {
    variant: { control: "select", options: ["row", "menu"], description: "row — коди в рядок, menu — кнопка зі списком повних назв" },
    place: { control: "select", options: ["header", "drawer"], description: "header — у шапці, drawer — у мобільному меню" },
    pathname: { control: "text", description: "Адреса сторінки: з неї поточна мова й адреси решти" },
  },
  args: { variant: "row", place: "header", pathname: "/about" },
  decorators: [
    (Story, { viewMode }) => (
      <UkTexts pages={pages}>
        <div className={`bg-canvas ${viewMode === "docs" ? "min-h-80" : "min-h-dvh"}`}>
          <Story />
        </div>
      </UkTexts>
    ),
  ],
} satisfies Meta<typeof LanguageSwitch>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Сам перемикач. */
export const Playground: Story = {
  render: (args) => (
    <div className="flex justify-end p-8">
      <LanguageSwitch {...args} />
    </div>
  ),
};

/** Уся шапка з перемикачем: так він стоятиме на сайті. */
const inHeader: Story["render"] = ({ variant }) => <Navigation languages={variant} />;

const at = (viewport: keyof typeof viewports, theme: "light" | "dark" = "light") => ({
  theme,
  viewport: { value: viewport, isRotated: false },
});

/** Меню відкриваємо після першого кадру: одразу після монтування шапка закриває його сама (ефект на зміну адреси). */
const openMenu: Story["play"] = async ({ canvasElement }) => {
  await new Promise((resolve) => setTimeout(resolve, 100));
  canvasElement.querySelector<HTMLButtonElement>("button[aria-expanded]")?.click();
};
const openList: Story["play"] = ({ canvasElement }) => canvasElement.querySelector<HTMLButtonElement>("button[popovertarget]")?.click();

export const RowHeader: Story = { name: "Варіант 1 · шапка · 1440", args: { variant: "row" }, render: inHeader, globals: at("w1440") };
export const RowHeader1024: Story = { name: "Варіант 1 · шапка · 1024", args: { variant: "row" }, render: inHeader, globals: at("w1024") };
export const RowHeaderDark: Story = { name: "Варіант 1 · шапка · темна", args: { variant: "row" }, render: inHeader, globals: at("w1440", "dark") };
export const RowDrawer: Story = { name: "Варіант 1 · мобільне меню · 375", args: { variant: "row" }, render: inHeader, globals: at("w375"), play: openMenu };

export const MenuHeader: Story = { name: "Варіант 2 · шапка · 1440", args: { variant: "menu" }, render: inHeader, globals: at("w1440") };
export const MenuHeaderOpen: Story = { name: "Варіант 2 · список відкрито", args: { variant: "menu" }, render: inHeader, globals: at("w1440"), play: openList };
export const MenuHeader1024: Story = { name: "Варіант 2 · шапка · 1024", args: { variant: "menu" }, render: inHeader, globals: at("w1024") };
export const MenuHeaderDark: Story = { name: "Варіант 2 · список · темна", args: { variant: "menu" }, render: inHeader, globals: at("w1440", "dark"), play: openList };
export const MenuDrawer: Story = { name: "Варіант 2 · мобільне меню · 375", args: { variant: "menu" }, render: inHeader, globals: at("w375"), play: openMenu };
