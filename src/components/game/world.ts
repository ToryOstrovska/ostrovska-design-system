import type { popColors } from "./palette";
import { spriteSize } from "./sprites";

/*
  Правила гри без полотна й браузера: рух, перешкоди, зіткнення, погода. Числа підібрано грою в прототипі –
  швидкість, стрибок, зони зіткнення й частоту перешкод без причини не міняй.
  Одиниці – пікселі сцени 360 × 150 (на екрані вона збільшена), час – секунди.
*/

/** Ширина сцени: на будь-якому екрані видно однаково далеко вперед. */
export const W = 360;
/** Найменша висота сцени. */
export const H = 150;
/** Рівень землі. */
export const GY = 128;
/** Після стількох монет приходять капкани й вовк. */
export const HARD = 200;

export type ObstacleKind = "mush" | "fir" | "trap" | "trapShut";
export type ItemKind = "coin" | "hen" | "rab" | "wolf";

interface Obstacle {
  k: ObstacleKind;
  x: number;
  w: number;
  h: number;
  done?: boolean;
}

interface Item {
  k: ItemKind;
  x: number;
  y: number;
  /** Фаза бігу. */
  ph: number;
  /** Вовк: скільки ще чекає за краєм екрана, перш ніж вибіжить. Тримає відстань між ним і перешкодами. */
  warn: number;
  gone?: boolean;
  miss?: boolean;
  done?: boolean;
}

interface Pop {
  x: number;
  y: number;
  /** `escaped` – слово зі словника («втік!»), решта – готовий напис. */
  text: string;
  color: keyof typeof popColors;
  t: number;
}

type SkyKind = "clear" | "rain" | "sun";

export interface World {
  t: number;
  dist: number;
  speed: number;
  coins: number;
  lives: number;
  /** Скільки ще лисичка блимає й не втрачає сердечок. */
  inv: number;
  fox: { x: number; y: number; vy: number; ground: boolean; fast: boolean };
  obs: Obstacle[];
  items: Item[];
  nextAt: number;
  rabbitAt: number;
  rabbits: number;
  henAt: number;
  hard: boolean;
  sinceTrap: number;
  wolfAt: number;
  pops: Pop[];
  banner: number;
  stars: [number, number][];
  shake: number;
  jumped: boolean;
  sky: { kind: SkyKind; from: number; to: number };
  /** Навчання (lesson.ts): швидкість стала, сердечка не зникають. `hit` – скільки їх забрав би удар. `null` – звичайна гра. */
  lesson: { speed: number; hit: number } | null;
}

const rnd = (a: number, b: number) => a + Math.random() * (b - a);

/** Скільки секунд триває погода. */
const SKY: Record<SkyKind, [number, number]> = { clear: [6, 14], rain: [14, 24], sun: [8, 13] };

export function newWorld(): World {
  return {
    t: 0,
    dist: 0,
    speed: 150,
    coins: 0,
    lives: 3,
    inv: 0,
    fox: { x: 40, y: GY - 30, vy: 0, ground: true, fast: false },
    obs: [],
    items: [],
    nextAt: 240,
    rabbitAt: rnd(22, 28),
    rabbits: 0,
    henAt: 0,
    hard: false,
    sinceTrap: 0,
    wolfAt: 0,
    pops: [],
    banner: 0,
    stars: Array.from({ length: 40 }, () => [Math.random() * W, Math.random() * (GY - 30)]),
    shake: 0,
    jumped: false,
    sky: { kind: "clear", from: 0, to: rnd(...SKY.clear) },
    lesson: null,
  };
}

export function jump(world: World) {
  world.jumped = true;
  if (!world.fox.ground) return;
  world.fox.vy = -345;
  world.fox.ground = false;
}

/** ↓ у повітрі: швидко вниз. */
export function drop(world: World) {
  if (!world.fox.ground) world.fox.fast = true;
}

export const item = (k: ItemKind, x: number, y: number, warn = 0): Item => ({ k, x, y, warn, ph: 0 });
const isRunner = ({ k }: Item) => k === "rab" || k === "wolf";

const clearAhead = (world: World, from: number, to: number) =>
  !world.obs.some((o) => o.x + o.w > from && o.x < to) && !world.items.some((i) => i.k === "wolf" && i.x > from - 40 && i.x < to + 40);

function spawn(world: World) {
  const minGap = world.speed * 0.85 + 80;
  if (world.items.some(isRunner)) {
    world.nextAt = world.dist + 60;
    return;
  }
  const r = Math.random();
  const big = world.t > 25 && r < 0.25;
  // Після 200 монет: капкан рідко (у середньому кожна шоста перешкода) і завжди поруч з ялинкою.
  const snap = world.hard && (world.sinceTrap >= 7 || (world.sinceTrap >= 3 && Math.random() < 0.2));
  world.sinceTrap = snap ? 0 : world.sinceTrap + 1;
  const kind = snap ? "fir" : r < 0.45 ? "mush" : "fir";
  const size = spriteSize(kind);
  const scale = big && !snap ? 2.6 : 2;
  const left = snap && Math.random() < 0.5;
  const wide = size.w * scale + (snap ? 40 : 0);
  world.obs.push({ k: kind, x: W + 10 + (left ? 40 : 0), w: Math.round(size.w * scale), h: Math.round(size.h * scale) });
  if (snap) world.obs.push({ k: "trap", x: W + 10 + (left ? 0 : size.w * scale + 4), w: 36, h: 14 });
  if (!snap && kind === "mush" && world.t > 40 && Math.random() < 0.3) {
    world.obs.push({ k: "mush", x: W + 10 + size.w * 2 + 2, w: size.w * 2, h: size.h * 2 });
  }
  const gap = rnd(minGap, minGap * 1.9) + (snap ? 40 : 0);
  if (Math.random() < 0.35) world.items.push(item("coin", W + 14, GY - 66));
  const after = W + 10 + wide + 44;
  if (world.lives < 3 && world.henAt > 0 && world.t >= world.henAt) {
    world.items.push(item("hen", after + gap * 0.3, GY - 28));
    world.henAt = 0;
  } else {
    const count = 1 + Math.floor(Math.random() * 3);
    const air = Math.random() < 0.3;
    for (let i = 0; i < count; i++) {
      world.items.push(item("coin", after + i * 18, air ? GY - 48 - (i === 1 ? 8 : 0) : GY - 18));
    }
  }
  world.nextAt = world.dist + gap;
}

/** Зона зіткнення: менша за малюнок на `p` з кожного боку. */
const box = (x: number, y: number, w: number, h: number, p: number) => ({ l: x + p, r: x + w - p, t: y + p, b: y + h - p });
type Box = ReturnType<typeof box>;
const hit = (a: Box, b: Box) => a.l < b.r && a.r > b.l && a.t < b.b && a.b > b.t;

function pop(world: World, x: number, y: number, text: string, color: Pop["color"]) {
  world.pops.push({ x, y, text, color, t: 0 });
}

/** Мінус сердечка. `true` – гру закінчено. */
function hurt(world: World, count: number) {
  const { fox, lesson } = world;
  world.shake = 0.25;
  pop(world, fox.x + 22, fox.y, `−${count} ♥`, "heart");
  if (lesson) {
    lesson.hit = count;
    world.inv = 1;
    return false;
  }
  world.lives -= count;
  world.inv = 1.4;
  if (world.lives <= 0) {
    world.lives = 0;
    return true;
  }
  if (!world.henAt) world.henAt = world.t + rnd(8, 14);
  return false;
}

/** Один крок гри. `held` – стрибок утримують (лисичка летить вище). `true` – сердечка скінчились. */
export function step(world: World, dt: number, held: boolean): boolean {
  world.t += dt;
  world.speed = world.lesson ? world.lesson.speed : Math.min(world.hard ? 340 : 300, 150 + world.t * 2.2);
  const dx = world.speed * dt;
  world.dist += dx;

  const { fox } = world;
  fox.vy += (held || fox.vy > 0 ? 1000 : 1700) * dt;
  if (fox.fast) fox.vy += 2200 * dt;
  fox.y += fox.vy * dt;
  if (fox.y >= GY - 30) {
    fox.y = GY - 30;
    fox.vy = 0;
    fox.ground = true;
    fox.fast = false;
  }
  if (world.inv > 0) world.inv -= dt;
  if (world.banner > 0) world.banner -= dt;
  if (!world.hard && world.coins >= HARD) {
    world.hard = true;
    world.banner = 2.6;
    world.sinceTrap = 9;
    world.wolfAt = world.t + rnd(5, 7);
  }
  if (world.dist >= world.nextAt) spawn(world);

  // Кролик приходить знову й знову.
  if (world.t >= world.rabbitAt && !world.items.some(isRunner) && !world.obs.some((o) => o.x > W - 140)) {
    world.items.push(item("rab", W + 10, GY - 28));
    world.rabbitAt = Infinity;
    world.nextAt = Math.max(world.nextAt, world.dist + W * 1.1);
  }
  // Після 200 монет – вовк, без попередження.
  if (world.hard && world.t >= world.wolfAt && !world.items.some((i) => i.k === "rab")) {
    if (clearAhead(world, W - 160, W + 80)) {
      world.items.push(item("wolf", W + 70, GY - 30, 0.75));
      world.nextAt = Math.max(world.nextAt, world.dist + W * 1.15);
      world.wolfAt = world.t + rnd(6, 10);
    } else world.wolfAt = world.t + 0.15;
  }

  for (const o of world.obs) o.x -= dx;
  for (const it of world.items) {
    if (it.k === "rab") {
      it.x -= dx * 0.5;
      it.ph += dt * (it.x < 130 ? 12 : 8);
      it.y = GY - 28 - Math.abs(Math.sin(it.ph)) * (it.x < 130 ? 24 : 12);
    } else if (it.k === "hen") it.x -= dx * 0.8;
    else if (it.k === "wolf") {
      if (it.warn > 0) it.warn -= dt;
      else {
        it.x -= dx + world.speed * 0.75 * dt;
        it.ph += dt * 14;
      }
    } else it.x -= dx;
  }

  const foxBox = box(fox.x, fox.y, 44, 30, 7);
  for (const o of world.obs) {
    if (o.done || world.inv > 0 || !hit(foxBox, box(o.x, GY - o.h, o.w, o.h, 4))) continue;
    o.done = true;
    if (o.k === "trap") {
      o.k = "trapShut";
      o.h = spriteSize("trapShut").h * 2;
    }
    if (hurt(world, 1)) return true;
  }
  for (const it of world.items) {
    if (it.gone) continue;
    if (it.k === "coin" && hit(foxBox, box(it.x, it.y, 14, 14, 0))) {
      it.gone = true;
      world.coins++;
    } else if (it.k === "hen" && hit(foxBox, box(it.x, it.y, 28, 28, 3))) {
      it.gone = true;
      world.lives = Math.min(3, world.lives + 1);
      pop(world, it.x + 14, it.y, "+1 ♥", "heart");
    } else if (it.k === "rab" && !it.miss) {
      const rabbit = box(it.x, it.y, 32, 28, 3);
      if (!hit(foxBox, rabbit)) continue;
      // Упіймати можна лише згори.
      if (fox.vy > 0 && foxBox.b < rabbit.t + 14) {
        it.gone = true;
        world.rabbits++;
        fox.vy = -260;
        world.coins += 50;
        pop(world, it.x + 16, it.y, "+50", "coin");
        world.rabbitAt = world.t + rnd(25, 35);
      } else {
        it.miss = true;
        pop(world, it.x + 16, it.y, "escaped", "missed");
        world.rabbitAt = world.t + rnd(20, 28);
      }
    } else if (it.k === "wolf" && !it.done && it.warn <= 0 && world.inv <= 0 && hit(foxBox, box(it.x, it.y, 52, 30, 6))) {
      it.done = true;
      if (hurt(world, 2)) return true;
    }
  }
  for (const it of world.items) {
    if (it.k !== "rab" || it.gone || it.x >= -40) continue;
    it.gone = true;
    world.rabbitAt = world.t + rnd(20, 28);
  }
  world.obs = world.obs.filter((o) => o.x > -60);
  world.items = world.items.filter((i) => !i.gone && i.x > -70);
  for (const p of world.pops) p.t += dt;
  world.pops = world.pops.filter((p) => p.t < 0.9);
  if (world.shake > 0) world.shake -= dt;
  return false;
}

const ramp = (t: number, a: number, b: number) => {
  const p = Math.max(0, Math.min(1, (t - a) / (b - a)));
  return p * p * (3 - 2 * p);
};

/**
 * Погода блоками у випадковому порядку, той самий блок двічі поспіль не йде: ясно; дощ (хмари темнішають, небо сіріє,
 * дощить, ясніє – завжди разом); яскраве сонце. `wet` і `glare` – від 0 до 1.
 */
export function weather(world: World) {
  const { t } = world;
  while (t >= world.sky.to) {
    const others = (Object.keys(SKY) as SkyKind[]).filter((kind) => kind !== world.sky.kind);
    const kind = others[Math.floor(Math.random() * others.length)];
    const from = world.sky.to;
    world.sky = { kind, from, to: from + rnd(...SKY[kind]) };
  }
  const { kind, from, to } = world.sky;
  const amount = (wanted: SkyKind, fade: number) => (kind === wanted ? ramp(t, from, from + fade) - ramp(t, to - fade, to) : 0);
  return { wet: amount("rain", 4), glare: amount("sun", 3) };
}
