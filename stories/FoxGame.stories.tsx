import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { Score } from "@/lib/leaderboard/types";
import { EndWindow, LearnedWindow, PauseWindow } from "@/src/components/game/GameWindows";
import { Leaderboard, type LeaderboardProps } from "@/src/components/game/Leaderboard";
import type { LessonView } from "@/src/components/game/lesson";
import { LessonHint } from "@/src/components/game/LessonHint";
import type { SaveOutcome } from "@/src/components/game/useLeaderboard";
import { PlayPage } from "@/src/components/pages/PlayPage";
import { at, viewports } from "./viewports";

/**
 * Гра «Лисичка-бігунка», сторінка /play (`PlayPage`): назва з кнопкою «?», гра (`FoxGame`), рейтинг, згорнуті правила.
 * У неї можна пограти просто тут: «Бігти!» відкриває гру на весь екран. День чи ніч – за темою.
 * На сайті перед нею йде інтро на 6 секунд, тут воно – лише в історії «Інтро» (зі «Зменшити рух» його немає).
 * «Пройти навчання» теж працює; підказка й вікно наприкінці – ще й окремими історіями.
 * Сервера тут немає, тож на сторінці рейтинг «недоступний», а запис результату в окремих історіях вдаваний.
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
const learned = () => <LearnedWindow open onRun={nothing} onAgain={nothing} onClose={nothing} />;
const hint = (view: Partial<LessonView>) => (
  <main className="game-stage relative flex-1 bg-grid">
    <LessonHint view={{ step: "mush", number: 5, total: 10, note: "task", touch: false, ...view }} />
  </main>
);
const end = (coins: number, rabbits: number, lives = 0, answer: SaveOutcome = { status: "saved", place: 12 }) => (
  <EndWindow
    result={{ coins, time: 83, rabbits, lives }}
    leaderboard={{ runOff: answer.status === "off", mine: null, save: async () => answer }}
    onAgain={nothing}
    onBoard={nothing}
    onClose={nothing}
  />
);
const rows: Score[] = Array.from({ length: 24 }, (_, index) => ({ nick: index === 3 ? "Найдовший нік 16" : `Лисичка ${index + 1}`, coins: 640 - index * 23, time: 301_000 - index * 9000 }));
const board = (args: LeaderboardProps) => (
  <main className="flex-1 bg-grid p-4 md:p-8">
    <Leaderboard {...args} />
  </main>
);
const full = { rows, runs: 1240, results: 312 };

export const Intro: Story = { name: "Інтро", args: { intro: true } };
export const Page375Light: Story = { name: "Сторінка · 375 · світла", globals: at("w375", "light") };
export const Page375Dark: Story = { name: "Сторінка · 375 · темна", globals: at("w375", "dark") };
export const Page768Light: Story = { name: "Сторінка · 768 · світла", globals: at("w768", "light") };
export const Page1440Light: Story = { name: "Сторінка · 1440 · світла", globals: at("w1440", "light") };
export const Page1440Dark: Story = { name: "Сторінка · 1440 · темна", globals: at("w1440", "dark") };

export const Pause375: Story = { name: "Пауза · 375", render: pause, globals: at("w375", "light") };
export const Pause1440: Story = { name: "Пауза · 1440", render: pause, globals: at("w1440", "light") };
export const Learned375: Story = { name: "Навчання · кінець · 375", render: learned, globals: at("w375", "light") };
export const Learned1440: Story = { name: "Навчання · кінець · 1440", render: learned, globals: at("w1440", "light") };
export const HintTask: Story = { name: "Навчання · підказка", render: () => hint({}), globals: at("w1440", "light") };
export const HintOk: Story = { name: "Навчання · вдалося", render: () => hint({ note: "ok" }), globals: at("w1440", "dark") };
export const HintHit: Story = { name: "Навчання · зачепили · 375", render: () => hint({ step: "wolf", number: 6, total: 9, note: "hit2", touch: true }), globals: at("w375", "light") };
export const End375: Story = { name: "Кінець гри · 375", render: () => end(42, 2), globals: at("w375", "light") };
export const End1440: Story = { name: "Кінець гри · 1440", render: () => end(42, 2), globals: at("w1440", "light") };
export const EndByPlayer: Story = { name: "Кінець гри · завершили самі", render: () => end(42, 2, 2), globals: at("w375", "light") };
export const EndNoCoins: Story = { name: "Кінець гри · без монет", render: () => end(0, 0), globals: at("w375", "light") };
export const EndGreat: Story = { name: "Кінець гри · понад 200 монет", render: () => end(215, 9), globals: at("w1440", "light") };
export const EndSaveFailed: Story = { name: "Кінець гри · не збереглося", render: () => end(42, 2, 0, { status: "error" }), globals: at("w375", "light") };
export const EndTaken: Story = { name: "Кінець гри · нік уже є", render: () => end(42, 2, 0, { status: "taken" }), globals: at("w375", "light") };
export const EndBoardOff: Story = { name: "Кінець гри · рейтинг недоступний", render: () => end(42, 2, 0, { status: "off" }), globals: at("w375", "light") };

export const Board375: Story = { name: "Рейтинг · 375", render: () => board({ board: full, mine: rows[3] }), globals: at("w375", "light") };
export const Board1440Dark: Story = { name: "Рейтинг · 1440 · темна", render: () => board({ board: full, mine: rows[3] }), globals: at("w1440", "dark") };
export const BoardMineLow: Story = { name: "Рейтинг · свій рядок нижче десятого", render: () => board({ board: full, mine: rows[14] }), globals: at("w375", "light") };
export const BoardEmpty: Story = { name: "Рейтинг · порожньо", render: () => board({ board: { rows: [], runs: 0, results: 0 }, mine: null }), globals: at("w375", "light") };
export const BoardOff: Story = { name: "Рейтинг · недоступний", render: () => board({ board: "off", mine: null }), globals: at("w375", "light") };
