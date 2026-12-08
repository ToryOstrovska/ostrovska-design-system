import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "../Button/Button";
import { Navigation } from "./Navigation";
import { toggleTheme } from "./useTheme";

/** Ширини макета: ті самі назви в тулбарі (Viewport) і в історіях. */
const viewports = {
  w375: { name: "375 · телефон", styles: { width: "375px", height: "844px" } },
  w768: { name: "768 · планшет", styles: { width: "768px", height: "1024px" } },
  w1440: { name: "1440 · компʼютер", styles: { width: "1440px", height: "900px" } },
};

const at = (viewport: keyof typeof viewports, theme: "light" | "dark") => ({
  theme,
  viewport: { value: viewport, isRotated: false },
});

/**
 * «Пекмен» — анімація зміни теми: лисичка зістрибує з плити, біжить до кнопки теми, їсть крапки, за нею йде «ніч»
 * (шапка в новій темі), сторінка під шапкою змінює тему кросфейдом, біля кнопки «пуф», лисичка вертається в плиту.
 * Автозапуску немає: рух лише у відповідь на дію.
 *
 * **Як запустити:** кнопка «Запустити «Пекмена»» нижче, або кнопка теми в шапці, або клік по лисичці-плиті.
 * Усі три — те саме. Повторний клік під час анімації одразу доводить її до кінця.
 *
 * **З `prefers-reduced-motion: reduce`** ніщо не біжить, крапок і «пуфу» немає: кольори міняються фейдом 150 мс
 * (`--duration-fast`, лише `opacity`). Як перевірити в Chrome: F12 → Ctrl+Shift+P → «Show Rendering» →
 * «Emulate CSS media feature prefers-reduced-motion» → `reduce`, потім запусти «Пекмена» знову.
 * З відкритим меню й під час зміни розміру вікна «Пекмен» теж не біжить, тема міняється миттєво.
 *
 * Тривалість: до 1023 px — `--duration-pekmen` (1,5 с), від 1024 px — `--duration-pekmen-wide` (2 с, усі кроки × 4/3).
 * Тулбар «Тема» задає лише початкову тему історії; далі її міняє сам «Пекмен».
 */
const meta = {
  title: "Components/Navigation/Шапка · Пекмен",
  component: Navigation,
  parameters: {
    layout: "fullscreen",
    viewport: { options: viewports },
  },
  // Під шапкою — сторінка-заглушка: на ній видно кросфейд теми. Кнопка запуску — частина історії, не шапки.
  decorators: [
    (Story) => (
      <div className="min-h-dvh bg-canvas">
        <Story />
        <div className="flex flex-col items-start gap-6 p-4 md:p-8">
          <Button type="button" onClick={toggleTheme}>
            Запустити «Пекмена»
          </Button>
          <p className="max-w-form text-body text-ink-muted">
            З prefers-reduced-motion: reduce лисичка не біжить, крапок і «пуфу» немає, кольори міняються фейдом 150 мс.
          </p>
          {Array.from({ length: 6 }, (_, index) => (
            <p key={index} className="w-full rounded-card bg-surface p-6 text-body text-ink-muted">
              Контент сторінки. Під час «Пекмена» він змінює тему кросфейдом, а шапка — лисичкою й «ніччю».
            </p>
          ))}
        </div>
      </div>
    ),
  ],
  // У Storybook адреси сторінки немає, тож «головну» задаємо явно.
  args: { onHome: true },
  argTypes: {
    current: { table: { disable: true } },
    onHome: { table: { disable: true } },
    className: { table: { disable: true } },
  },
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const LightToDark: Story = { name: "Світла → темна · 1440", globals: at("w1440", "light") };
export const DarkToLight: Story = { name: "Темна → світла · 1440", globals: at("w1440", "dark") };
export const LightToDarkPhone: Story = { name: "Світла → темна · 375", globals: at("w375", "light") };
export const DarkToLightPhone: Story = { name: "Темна → світла · 375", globals: at("w375", "dark") };
