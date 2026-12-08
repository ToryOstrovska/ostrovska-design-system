import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { foxLandingScript } from "@/app/fox-landing";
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
 * Новий «захід на сайт ззовні»: прибирає мітку й виконує той самий скрипт, що стоїть у <head> сайту.
 * Історія живе в iframe Storybook (referrer — той самий сайт, а після F5 тип навігації — "reload"),
 * тому на час скрипта підставляємо звичайний перехід із порожнім referrer.
 * `reduce` — скрипт бачить увімкнений prefers-reduced-motion.
 */
function replay(reduce: boolean) {
  finishLanding();
  const layer = document.querySelector<HTMLElement>(".fox-landing");
  // Без цього браузер обʼєднає зняття й повернення мітки, і рух не почнеться спочатку.
  layer?.getBoundingClientRect();

  const realMatchMedia = window.matchMedia;
  // Власні властивості перекривають справжні з прототипів; delete нижче повертає все як було.
  Object.defineProperty(document, "referrer", { value: "", configurable: true });
  Object.defineProperty(performance, "getEntriesByType", { value: () => [{ type: "navigate" }], configurable: true });
  if (reduce) window.matchMedia = () => ({ matches: false }) as MediaQueryList;
  const script = document.createElement("script");
  script.textContent = foxLandingScript;
  document.head.append(script);
  script.remove();
  window.matchMedia = realMatchMedia;
  Reflect.deleteProperty(document, "referrer");
  Reflect.deleteProperty(performance, "getEntriesByType");

  if (layer) watchLanding(layer);
}

/**
 * «Приземлення» — коли людина зайшла на сайт ззовні (нова вкладка, закладка, посилання з іншого сайту), лисичка падає згори в плиту логотипа (≈ 450 мс).
 * Зміст сторінки видно з першого кадру, заставки немає. Після оновлення й переходів усередині сайту лисичка вже на місці. У браузері нічого не зберігається.
 *
 * **Як запустити:** історія грає сама, коли її відкрито; кнопка «Повторити» знімає мітку `data-fox-landing` з `<html>`
 * і запускає скрипт сайту спочатку, ніби сторінку щойно відкрито в новій вкладці. Клік по плиті чи кнопці теми під час падіння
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
    nextjs: { appDirectory: true, navigation: { pathname: "/" } },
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
              : "Захід на сайт ззовні: лисичка падає в плиту логотипа, сторінка вже на місці."}
          </p>
        </div>
      </div>
    ),
  ],
  play: ({ parameters }) => replay(parameters.reduce),
  argTypes: {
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
