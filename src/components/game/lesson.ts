import { GY, item, newWorld, W, type World } from "./world";
import { spriteSize, type SpriteName } from "./sprites";

/*
  Навчання: ті самі правила, рух і зіткнення, що й у грі (world.ts), але на кожному кроці – лише один предмет,
  швидкість стала, а сердечка не зникають. Без полотна й текстів: що написати, каже `note`, слова – в i18n/<мова>/play.ts.
*/

export type LessonStep = "jump" | "high" | "drop" | "coin" | "mush" | "trap" | "wolf" | "rab" | "hen" | "pause";

/** Що показує підказка: завдання, «Чудово!», «спробуйте ще раз», «Далі!» після трьох спроб, мінус одне чи два сердечка. */
export type LessonNote = "task" | "ok" | "miss" | "on" | "hit1" | "hit2";

export interface LessonView {
  step: LessonStep;
  /** Від 1. */
  number: number;
  total: number;
  note: LessonNote;
  /** Завдання для дотику, а не для клавіатури. */
  touch: boolean;
}

/** Після стількох невдалих спроб крок проходить далі. */
const TRIES = 3;
/** Скільки секунд видно відповідь. */
const SHOW = { ok: 0.9, on: 1.6, again: 1.9 };
/** Через скільки секунд після завдання зʼявляється предмет. */
const DELAY = 1.1;
/** Тихіше за «високо» – звичайний стрибок (≈ 35 px), затиснутий – до 59. */
const HIGH = 48;

const obstacle = (k: "mush" | "fir" | "trap", x: number) => {
  const { w, h } = spriteSize(k);
  return { k, x, w: w * 2, h: h * 2 };
};

const PUT: Partial<Record<LessonStep, (world: World) => void>> = {
  coin: ({ items }) => [0, 1, 2].forEach((i) => items.push(item("coin", W + 10 + i * 18, GY - 18))),
  mush: ({ obs }) => obs.push(obstacle("mush", W + 10), obstacle("fir", W + 240)),
  trap: ({ obs }) => obs.push(obstacle("trap", W + 10)),
  wolf: ({ items }) => items.push(item("wolf", W + 70, GY - 30, 0.75)),
  rab: ({ items }) => items.push(item("rab", W + 10, GY - 28)),
  hen: (world) => {
    world.lives = 2;
    world.items.push(item("hen", W + 10, GY - 28));
  },
};
const WIDTH = { coin: 14, hen: 28, rab: 32, wolf: 52 };

/** Малюнок у підказці. На кроці «пауза» його немає. */
export const lessonSprites: Partial<Record<LessonStep, SpriteName>> = {
  jump: "foxJ",
  high: "foxJ",
  drop: "foxJ",
  coin: "coinA",
  mush: "mush",
  trap: "trap",
  wolf: "wolfA",
  rab: "rabA",
  hen: "hen",
};

export type Lesson = ReturnType<typeof createLesson>;

/** `touch` – без кроку «швидко вниз»: на дотиковому екрані ↓ немає. `onView` – підказка змінилася. */
export function createLesson(touch: boolean, onView: (view: LessonView) => void) {
  const steps: LessonStep[] = ["jump", "high", ...(touch ? [] : (["drop"] as const)), "coin", "mush", "trap", "wolf", "rab", "hen", "pause"];
  const rules = { speed: 150, hit: 0 };
  const world: World = { ...newWorld(), lesson: rules, nextAt: Infinity, rabbitAt: Infinity, jumped: true, sky: { kind: "clear", from: 0, to: Infinity } };

  let index = 0;
  let fails = 0;
  /** Секунди від початку спроби. */
  let t = 0;
  let put = false;
  /** Найвища точка стрибка. */
  let top = 0;
  let dropped = false;
  let before = { coins: 0, rabbits: 0 };
  /** Відповідь уже на екрані: скільки їй лишилося. */
  let wait = 0;
  let next = false;

  const show = (note: LessonNote) => onView({ step: steps[index], number: index + 1, total: steps.length, note, touch });

  function begin() {
    t = 0;
    put = false;
    top = 0;
    dropped = false;
    before = { coins: world.coins, rabbits: world.rabbits };
    rules.hit = 0;
    rules.speed = steps[index] === "trap" ? 200 : 150;
    world.obs = [];
    world.items = [];
    world.lives = 3;
    show("task");
  }

  function good() {
    next = true;
    wait = SHOW.ok;
    show("ok");
  }

  function bad(note: LessonNote) {
    fails++;
    next = fails >= TRIES;
    wait = next ? SHOW.on : SHOW.again;
    show(next ? "on" : note);
  }

  /** Після кожного кроку гри. `true` – навчання пройдено. */
  function tick(dt: number): boolean {
    const { fox } = world;
    // Упійманий кролик призначає наступного: у навчанні він не потрібен.
    world.rabbitAt = Infinity;
    t += dt;
    if (wait > 0) {
      wait -= dt;
      if (wait > 0) return false;
      if (next) {
        fails = 0;
        if (++index >= steps.length) return true;
      }
      begin();
      return false;
    }

    top = Math.max(top, GY - 30 - fox.y);
    const landed = fox.ground && top > 5;
    const step = steps[index];
    if (step === "jump") {
      if (landed) good();
    } else if (step === "high") {
      if (landed && top > HIGH) good();
      else if (landed) top = 0;
    } else if (step === "drop") {
      dropped ||= fox.fast;
      if (dropped && fox.ground) good();
    } else if (step !== "pause") {
      if (!put) {
        if (t > DELAY && fox.ground) {
          put = true;
          PUT[step]?.(world);
        }
        return false;
      }
      if (step === "rab" && world.rabbits > before.rabbits) {
        good();
        return false;
      }
      const ahead = world.obs.some((o) => o.x + o.w > fox.x) || world.items.some((i) => !i.miss && i.x + WIDTH[i.k] > fox.x);
      if (ahead) return false;
      if (rules.hit) bad(rules.hit > 1 ? "hit2" : "hit1");
      else if (step === "rab" || (step === "coin" && world.coins === before.coins) || (step === "hen" && world.lives < 3)) bad("miss");
      else good();
    }
    return false;
  }

  /** P або значок ІІ. `true` – це було завдання кроку, справжня пауза не потрібна. */
  function pausePressed() {
    if (steps[index] !== "pause") return false;
    if (wait <= 0) good();
    return true;
  }

  begin();
  return { world, tick, pausePressed };
}
