import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { EndWindow, PauseWindow } from "@/src/components/game/GameWindows";
import { PlayPage } from "@/src/components/pages/PlayPage";
import { at, viewports } from "./viewports";

/**
 * Гра «Лисичка-бігунка», сторінка /play (`PlayPage`): назва з кнопкою «?», гра (`FoxGame`), згорнуті правила.
 * У неї можна пограти просто тут: «Бігти!» відкриває гру на весь екран. День чи ніч – за темою.
 * На сайті перед нею йде інтро на 6 секунд, тут воно – лише в історії «Інтро» (зі «Зменшити рух» його немає).
 * Рушій – `src/components/game/engine.ts`, кольори малюнків – `palette.ts`, тексти – `i18n/<мова>/play.ts`.
 * Панель вікон темна в обох темах, як корпус гри. Шапку й футер сайт додає в `app/SiteShell.tsx`.
 */
const meta = {
  title: "Sections/FoxGame",
  component: PlayPage,
  args: { intro: false },
  parameters: {
    layout: "fullscreen",
    viewport: { options: viewports },
    controls: { disable: true },
    nextjs: { appDirectory: true, navigation: { pathname: "/play" } },
  },
  decorators: [
    (Story) => (
      <div className="flex min-h-dvh flex-col">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof PlayPage>;

export default meta;
type Story = StoryObj<typeof meta>;

const nothing = () => {};
const pause = () => <PauseWindow open onResume={nothing} onQuit={nothing} />;
const end = (coins: number, rabbits: number, lives = 0) => <EndWindow result={{ coins, time: 83, rabbits, lives }} onAgain={nothing} onClose={nothing} />;

export const Intro: Story = { name: "Інтро", args: { intro: true } };
export const Page375Light: Story = { name: "Сторінка · 375 · світла", globals: at("w375", "light") };
export const Page375Dark: Story = { name: "Сторінка · 375 · темна", globals: at("w375", "dark") };
export const Page768Light: Story = { name: "Сторінка · 768 · світла", globals: at("w768", "light") };
export const Page1440Light: Story = { name: "Сторінка · 1440 · світла", globals: at("w1440", "light") };
export const Page1440Dark: Story = { name: "Сторінка · 1440 · темна", globals: at("w1440", "dark") };

export const Pause375: Story = { name: "Пауза · 375", render: pause, globals: at("w375", "light") };
export const Pause1440: Story = { name: "Пауза · 1440", render: pause, globals: at("w1440", "light") };
export const End375: Story = { name: "Кінець гри · 375", render: () => end(42, 2), globals: at("w375", "light") };
export const End1440: Story = { name: "Кінець гри · 1440", render: () => end(42, 2), globals: at("w1440", "light") };
export const EndByPlayer: Story = { name: "Кінець гри · завершили самі", render: () => end(42, 2, 2), globals: at("w375", "light") };
export const EndNoCoins: Story = { name: "Кінець гри · без монет", render: () => end(0, 0), globals: at("w375", "light") };
export const EndGreat: Story = { name: "Кінець гри · понад 200 монет", render: () => end(215, 9), globals: at("w1440", "light") };
