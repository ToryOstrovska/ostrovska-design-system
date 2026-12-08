import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FOX_LANDED_KEY, foxLandingScript } from "@/app/fox-landing";
import { Button } from "../Button/Button";
import { finishLanding, watchLanding } from "./landing-run";
import { Navigation } from "./Navigation";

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
 * Новий «перший захід за сесію»: прибирає мітку й ключ і виконує той самий скрипт, що стоїть у <head> сайту.
 * `reduce` — скрипт бачить увімкнений prefers-reduced-motion.
 */
function replay(reduce: boolean) {
  finishLanding();
  try {
    sessionStorage.removeItem(FOX_LANDED_KEY);
  } catch {
    // Сховище недоступне: скрипт нічого не зробить, лисичка лишиться в плиті.
  }
  const layer = document.querySelector<HTMLElement>(".fox-landing");
  // Без цього браузер обʼєднає зняття й повернення мітки, і рух не почнеться спочатку.
  layer?.getBoundingClientRect();

  const realMatchMedia = window.matchMedia;
  if (reduce) window.matchMedia = () => ({ matches: false }) as MediaQueryList;
  const script = document.createElement("script");
  script.textContent = foxLandingScript;
  document.head.append(script);
  script.remove();
  window.matchMedia = realMatchMedia;

  if (layer) watchLanding(layer);
}

/**
 * «Приземлення» — на першій сторінці, відкритій за сесію, лисичка падає згори в плиту логотипа (≈ 450 мс).
 * Зміст сторінки видно з першого кадру, заставки немає. Далі в тій самій вкладці лисичка вже на місці.
 *
 * **Як запустити:** історія грає сама, коли її відкрито; кнопка «Повторити» очищає ключ `fox-landed` у `sessionStorage`
 * і мітку `data-fox-landing` на `<html>` та запускає все спочатку. Клік по плиті чи кнопці теми під час падіння
 * одразу ставить лисичку в плиту, далі біжить «Пекмен».
 *
 * **З `prefers-reduced-motion: reduce`** руху немає, лисичка в плиті одразу — історії «Без руху». Вони показують рішення
 * скрипта; справжнє налаштування: F12 → Ctrl+Shift+P → «Show Rendering» → «prefers-reduced-motion» → `reduce`.
 */
const meta = {
  title: "Components/Navigation/Шапка · Приземлення",
  component: Navigation,
  parameters: {
    layout: "fullscreen",
    viewport: { options: viewports },
    reduce: false,
  },
  decorators: [
    (Story, { parameters }) => (
      <div className="min-h-dvh bg-canvas">
        <Story />
        <div className="flex flex-col items-start gap-6 p-4 md:p-8">
          <Button type="button" onClick={() => replay(parameters.reduce)}>
            Повторити
          </Button>
          <p className="max-w-form text-body text-ink-muted">
            {parameters.reduce
              ? "prefers-reduced-motion: reduce — лисичка в плиті з першого кадру, нічого не рухається."
              : "Перший захід за сесію: лисичка падає в плиту логотипа, сторінка вже на місці."}
          </p>
        </div>
      </div>
    ),
  ],
  play: ({ parameters }) => replay(parameters.reduce),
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

export const Landing: Story = { name: "Приземлення · 1440", globals: at("w1440", "light") };
export const LandingPhone: Story = { name: "Приземлення · 375", globals: at("w375", "light") };
export const LandingDark: Story = { name: "Приземлення · 1440, темна", globals: at("w1440", "dark") };
export const ReducedMotion: Story = {
  name: "Без руху (reduced-motion) · 1440",
  globals: at("w1440", "light"),
  parameters: { reduce: true },
};
export const ReducedMotionPhone: Story = {
  name: "Без руху (reduced-motion) · 375",
  globals: at("w375", "light"),
  parameters: { reduce: true },
};
