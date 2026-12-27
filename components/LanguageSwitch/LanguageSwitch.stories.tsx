import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Navigation } from "@/components/Navigation/Navigation";
import { UkTexts } from "@/i18n/uk/provider";
import { langs, type SitePages } from "@/lib/i18n";
import { LanguageSwitch } from "./LanguageSwitch";

/** На сайті перекладів ще немає, тож тут сторінка «Про мене» ніби є трьома мовами. */
const pages: SitePages = { "/about": [...langs] };

const viewports = {
  w360: { name: "360 · телефон", styles: { width: "360px", height: "800px" } },
  w375: { name: "375 · телефон", styles: { width: "375px", height: "844px" } },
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
    place: { control: "select", options: ["header", "drawer"], description: "header — кнопка зі списком у шапці, drawer — чипи в мобільному меню" },
    pathname: { control: "text", description: "Адреса сторінки: з неї поточна мова й адреси решти" },
  },
  args: { place: "header", pathname: "/about" },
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
const inHeader: Story["render"] = () => <Navigation languages />;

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

export const Header: Story = { name: "Шапка · 1440", render: inHeader, globals: at("w1440") };
export const HeaderOpen: Story = { name: "Шапка · список відкрито", render: inHeader, globals: at("w1440"), play: openList };
export const HeaderOpenDark: Story = { name: "Шапка · список · темна", render: inHeader, globals: at("w1440", "dark"), play: openList };
export const Header1024: Story = { name: "Шапка · список · 1024", render: inHeader, globals: at("w1024"), play: openList };
export const Drawer360: Story = { name: "Мобільне меню · 360", render: inHeader, globals: at("w360"), play: openMenu };
export const Drawer375: Story = { name: "Мобільне меню · 375", render: inHeader, globals: at("w375"), play: openMenu };
export const DrawerDark: Story = { name: "Мобільне меню · темна", render: inHeader, globals: at("w375", "dark"), play: openMenu };
