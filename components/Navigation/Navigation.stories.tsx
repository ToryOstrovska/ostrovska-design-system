import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Navigation } from "./Navigation";

/** Ширини макета: ті самі назви в тулбарі (Viewport) і в історіях. */
const viewports = {
  w375: { name: "375 · телефон", styles: { width: "375px", height: "844px" } },
  w768: { name: "768 · планшет", styles: { width: "768px", height: "1024px" } },
  w1440: { name: "1440 · компʼютер", styles: { width: "1440px", height: "900px" } },
};

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  parameters: {
    layout: "fullscreen",
    viewport: { options: viewports },
    // Адреса сторінки для usePathname: від неї залежить активний пункт.
    nextjs: { appDirectory: true, navigation: { pathname: "/" } },
    docs: {
      description: {
        component:
          "Шапка: логотип-лисичка (76 px на 375, 80 px з md) і імʼя з md — посилання на головну, меню з lg, кнопка теми, бургер до lg. " +
          "Коли сторінку прокручено — лінія й тінь знизу. Бургер відкриває меню-діалог: до md на весь екран, з md шухляда. " +
          "Активний пункт — за адресою сторінки: у Storybook її задає parameters.nextjs.navigation.pathname, дивись історії «Сторінка …». " +
          "Ширину перевіряй кнопкою Viewport у тулбарі.",
      },
    },
  },
  // Під шапкою — висока сторінка-заглушка: її можна прокрутити, і видно, що меню лягає поверх неї.
  // У Docs вона коротка, щоб не розтягувати сторінку документації.
  decorators: [
    (Story, { viewMode }) => (
      <div className={`bg-canvas ${viewMode === "docs" ? "min-h-80" : "min-h-dvh"}`}>
        <Story />
        <div className="flex flex-col gap-8 p-4 text-body text-ink-muted">
          {Array.from({ length: viewMode === "docs" ? 1 : 24 }, (_, index) => (
            <p key={index} className="rounded-card bg-surface p-6">
              Контент сторінки. Прокрути вниз: шапка лишається вгорі, під нею зʼявляються лінія й тінь.
            </p>
          ))}
        </div>
      </div>
    ),
  ],
  argTypes: {
    className: { table: { disable: true } },
  },
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Історія зі станом: тему й ширину задано, тож вигляд завжди той самий, що в макеті. */
const at = (viewport: keyof typeof viewports, theme: "light" | "dark") => ({
  theme,
  viewport: { value: viewport, isRotated: false },
});

const scrollPage: Story["play"] = () => window.scrollTo({ top: 240, behavior: "instant" });

/** Меню відкриваємо після першого кадру: одразу після монтування шапка закриває його сама (ефект на зміну адреси). */
const openMenu: Story["play"] = async ({ canvasElement }) => {
  await new Promise((resolve) => setTimeout(resolve, 100));
  canvasElement.querySelector<HTMLButtonElement>("button[aria-expanded]")?.click();
};

/** Адреса сторінки для `usePathname`. `appDirectory` — з meta. */
const onPage = (pathname: string) => ({ nextjs: { navigation: { pathname } } });

export const Playground: Story = {};

export const PageHome: Story = { name: "Сторінка / · жоден пункт не активний", globals: at("w1440", "light"), parameters: onPage("/") };
export const PageWork: Story = { name: "Сторінка /work · активний «Роботи»", globals: at("w1440", "light"), parameters: onPage("/work") };
export const PageAbout: Story = { name: "Сторінка /about · активний «Про мене»", globals: at("w1440", "light"), parameters: onPage("/about") };
export const PageContact: Story = { name: "Сторінка /contact · активний «Контакти»", globals: at("w1440", "light"), parameters: onPage("/contact") };

export const TopLight: Story = { name: "Вгорі сторінки · світла", globals: at("w1440", "light") };
export const TopDark: Story = { name: "Вгорі сторінки · темна", globals: at("w1440", "dark") };

export const ScrolledLight: Story = { name: "Прокручено · світла", globals: at("w1440", "light"), play: scrollPage };
export const ScrolledDark: Story = { name: "Прокручено · темна", globals: at("w1440", "dark"), play: scrollPage };

export const MenuClosed: Story = { name: "Меню закрито · 375", globals: at("w375", "light") };
export const DrawerClosed: Story = { name: "Шухляда закрита · 768", globals: at("w768", "light") };

export const MenuOpenAbout: Story = {
  name: "Меню відкрито · 375 · /about",
  globals: at("w375", "light"),
  parameters: onPage("/about"),
  play: openMenu,
};
export const MenuOpenContact: Story = {
  name: "Меню відкрито · 375 · /contact",
  globals: at("w375", "light"),
  parameters: onPage("/contact"),
  play: openMenu,
};

export const MenuOpenLight: Story = { name: "Меню відкрито · 375 · світла", globals: at("w375", "light"), play: openMenu };
export const MenuOpenDark: Story = { name: "Меню відкрито · 375 · темна", globals: at("w375", "dark"), play: openMenu };

/** Опубліковано кейс автоматизації: після «Роботи» є «Автоматизації». */
export const MenuOpenAutomation: Story = {
  name: "Меню відкрито · 375 · з «Автоматизаціями»",
  globals: at("w375", "light"),
  args: { automation: true },
  play: openMenu,
};

export const DrawerOpenLight: Story = { name: "Шухляда відкрита · 768 · світла", globals: at("w768", "light"), play: openMenu };
export const DrawerOpenDark: Story = { name: "Шухляда відкрита · 768 · темна", globals: at("w768", "dark"), play: openMenu };
