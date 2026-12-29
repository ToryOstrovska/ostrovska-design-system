import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { ReviewCardData } from "@/src/components/sections/ReviewCard";
import { Reviews } from "@/src/components/sections/Reviews";
import { at, viewports } from "./viewports";

/** Усе нижче – вигадані зразки для Storybook. Справжні відгуки лише в Keystatic. */
const short: ReviewCardData = {
  id: "short",
  name: "Зразок Короткий",
  position: "Посада, Компанія",
  relation: "Клієнт",
  headline: "Короткий приклад відгуку.",
  rest: [],
  source: "Відгук із сайту",
  date: "грудень 2026",
};

/** На 1440 у трьох колонках – чотири рядки. */
const fourLines: ReviewCardData = {
  id: "four",
  name: "Зразок Чотири-Рядки",
  position: "Посада, Компанія",
  relation: "Колега",
  headline:
    "Приклад думки на чотири рядки: слова тут нічого не означають, вони лише показують, як картка тримає висоту, коли тексту саме стільки, скільки треба.",
  rest: [],
  source: "Рекомендація в LinkedIn",
  date: "листопад 2026",
};

const long: ReviewCardData = {
  id: "long",
  name: "Зразок Із-Довгим-Іменем Та Прізвищем",
  position: "Дуже довга назва посади, Компанія з довгою назвою",
  relation: "Разом навчались",
  headline:
    "Приклад найдовшої думки, рівно на сто шістдесят символів: вона не вміщується в чотири рядки на телефоні, тож там її обрізано трьома крапками, а решту видно далі.",
  rest: [
    "Перший абзац решти відгуку. На екрані його видно лише у вікні.",
    "Другий абзац. Картка під вікном не змінюється.",
  ],
  source: "Рекомендація в LinkedIn",
  date: "жовтень 2026",
};

/** Для вікна: посада на 220 символів, 9 абзаців разом із головною думкою. Текст гортається, імʼя, посада й хрестик стоять на місці. */
const veryLong: ReviewCardData = {
  ...long,
  id: "very-long",
  name: "Зразок Дев’ять-Абзаців",
  position:
    "Приклад посади на двісті двадцять символів: ".padEnd(220, "керівниця відділу, менторка, викладачка й авторка курсів у компанії з довгою назвою, що займає кілька рядків; "),
  rest: Array.from(
    { length: 8 },
    (_, i) =>
      `Абзац ${i + 1} решти відгуку. Слова тут нічого не означають: вони лише займають кілька рядків, щоб текст не вмістився у вікно і його довелося гортати пальцем, коліщатком або стрілками.`,
  ),
  translation: "переклад з\u00a0англійської",
};

/** Мова оригіналу: англійська, німецька, інша (текст з адмінки) й українська, без підпису. */
const translated: ReviewCardData[] = [
  { ...long, id: "en", name: "Зразок З-Англійської", translation: "переклад з\u00a0англійської" },
  { ...short, id: "uk", name: "Зразок Українською" },
  { ...fourLines, id: "de", name: "Зразок З-Німецької", translation: "переклад з\u00a0німецької" },
  { ...short, id: "other", name: "Зразок З-Іншої-Мови", translation: "переклад з\u00a0польської" },
];

const five = [long, short, fourLines, { ...short, id: "short-2" }, { ...long, id: "long-2" }];

/** «Відгуки» на головній: картки відгуків різної довжини й кількості. Тексти – зразки. */
const meta = {
  title: "Sections/Reviews",
  component: Reviews,
  parameters: { layout: "fullscreen", viewport: { options: viewports } },
  args: { reviews: five },
} satisfies Meta<typeof Reviews>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = { name: "0 відгуків", globals: at("w1440", "light"), args: { reviews: [] } };
export const One: Story = { name: "1 відгук", globals: at("w1440", "light"), args: { reviews: [long] } };
export const OneShort: Story = { name: "1 короткий відгук", globals: at("w1440", "light"), args: { reviews: [short] } };
export const Two: Story = { name: "2 відгуки", globals: at("w1440", "light"), args: { reviews: [short, fourLines] } };
export const Three: Story = { name: "3 відгуки", globals: at("w1440", "light"), args: { reviews: [short, fourLines, long] } };
export const Five: Story = { name: "5 відгуків", globals: at("w1440", "light") };
export const ShortOnly: Story = {
  name: "Лише короткі: без місця під кнопку",
  globals: at("w1440", "light"),
  args: { reviews: [short, { ...short, id: "b" }, { ...short, id: "c" }] },
};
export const Dialog: Story = {
  name: "Вікно: довгий і короткий відгук",
  globals: at("w1440", "light"),
  args: { reviews: [veryLong, { ...short, rest: ["Один короткий абзац."] }, short] },
};
export const W375Dialog: Story = { name: "375 · вікно на весь екран", globals: at("w375", "light"), args: { reviews: [veryLong, { ...short, rest: ["Один короткий абзац."] }] } };
export const W768DialogDark: Story = { name: "768 · вікно, темна", globals: at("w768", "dark"), args: { reviews: [veryLong, { ...short, rest: ["Один короткий абзац."] }] } };
export const Translated: Story = { name: "Переклади", globals: at("w1440", "light"), args: { reviews: translated } };
export const W375Translated: Story = { name: "375 · переклади", globals: at("w375", "light"), args: { reviews: translated } };
export const W375Light: Story = { name: "375 · світла", globals: at("w375", "light") };
export const W375Empty: Story = { name: "375 · 0 відгуків", globals: at("w375", "light"), args: { reviews: [] } };
export const W375One: Story = { name: "375 · 1 відгук", globals: at("w375", "light"), args: { reviews: [long] } };
export const W768One: Story = { name: "768 · 1 відгук", globals: at("w768", "light"), args: { reviews: [long] } };
export const W768Two: Story = { name: "768 · 2 відгуки", globals: at("w768", "light"), args: { reviews: [short, fourLines] } };
export const W768Dark: Story = { name: "768 · темна", globals: at("w768", "dark") };
export const W1024Three: Story = { name: "1024 · 3 відгуки", globals: at("w1024", "light"), args: { reviews: [short, fourLines, long] } };
export const W1440Dark: Story = { name: "1440 · темна", globals: at("w1440", "dark") };
