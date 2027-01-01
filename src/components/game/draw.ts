import { details, popColors, scene, sky, type Rgb } from "./palette";
import type { SpriteImages } from "./sprites";
import { GY, H, W, weather, type World } from "./world";

/** Написи на самому полотні, мовою сторінки. */
export interface GameTexts {
  tipKey: string;
  tipTouch: string;
  escaped: string;
  warn1: string;
  warn2: string;
}

export interface Frame {
  ctx: CanvasRenderingContext2D;
  images: SpriteImages;
  /** `null` – гру ще не почато: лисичка стоїть на старті. */
  world: World | null;
  /** Скільки справжніх пікселів полотна в одному пікселі сцени. */
  k: number;
  /** Висота видимої сцени: на високому екрані більше неба й землі. */
  viewH: number;
  night: boolean;
  /** «Зменшити рух»: без тремтіння екрана й крапель дощу. */
  reduce: boolean;
  running: boolean;
  /** До забігу: як високо лисичка, 1…0. Після інтро вона падає згори на своє місце. */
  air: number;
  touch: boolean;
  fontFamily: string;
  texts: GameTexts;
}

/** x, y (частка неба), розмір, швидкість, колір; останні три – лише в дощ. */
const CLOUDS: [number, number, number, number, 0 | 1 | 2][] = [
  [0.1, 0.1, 2, 0.05, 0],
  [0.42, 0.55, 1, 0.03, 1],
  [0.62, 0.04, 1, 0.03, 2],
  [0.9, 0.42, 2, 0.05, 1],
  [0.28, 0.02, 2, 0.04, 0],
  [0.55, 0.3, 2, 0.045, 2],
  [0.75, 0.12, 2, 0.04, 0],
];
const DROPS = Array.from({ length: 70 }, () => [Math.random(), Math.random(), 260 + Math.random() * 120]);
/** Зірки, поки гру не почато. */
const START_STARS: [number, number][] = [
  [40, 30],
  [120, 60],
  [200, 20],
  [300, 50],
  [260, 90],
  [80, 90],
];

const wrap = (x: number, m: number) => ((x % m) + m) % m;
const mix = (a: Rgb, b: Rgb, p: number) => a.map((v, i) => v + (b[i] - v) * p) as Rgb;

export function formatTime(seconds: number) {
  const s = Math.floor(seconds);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

/** Центр часу вгорі: разом зі значком паузи вони стоять по центру як пара. */
const TIME_X = W / 2 - 12;
/** Центр значка паузи, один для малюнка й зони натискання. У навчанні часу немає, тож значок сам по центру. */
const pauseX = (inLesson: boolean) => (inLesson ? W / 2 : W / 2 + 17);

/** Чи влучили в кнопку паузи, у пікселях сцени. Зона натискання – не менше 44 px на екрані (`scale` – px екрана в одному пікселі сцени). */
export function isPauseButton(x: number, y: number, scale: number, inLesson: boolean) {
  const half = Math.max(15, 22 / scale);
  return Math.abs(x - pauseX(inLesson)) < half && y < Math.max(30, 44 / scale);
}

export function draw({ ctx, images, world, k, viewH: h, night, reduce, running, air: foxAir, touch, fontFamily, texts }: Frame) {
  /** Плавний рух: крок в один справжній піксель, а не в піксель сцени. */
  const snap = (x: number) => Math.round(x * k) / k;
  const font = (weight: number, size: number) => `${weight} ${size}px ${fontFamily}`;
  const colors = night ? scene.night : scene.day;
  const air = night ? sky.night : sky.day;

  const oy = h > H + 60 ? Math.round((h - H) * 0.72) : h - H;
  const t = world?.t ?? 0;
  const d = world?.dist ?? 0;
  const { wet, glare } = world ? weather(world) : { wet: 0, glare: 0 };
  const skyH = GY + oy;

  const disc = (x: number, y: number, r: number, color: string) => {
    ctx.fillStyle = color;
    for (let q = -Math.ceil(r / 2) * 2; q < r; q += 2) {
      const w = Math.round(Math.sqrt(Math.max(0, r * r - (q + 1) ** 2)) / 2) * 2;
      if (w) ctx.fillRect(Math.round(x) - w, Math.round(y) + q, w * 2, 2);
    }
  };
  const hills = (offset: number, base: number, a1: number, f1: number, a2: number, f2: number, color: string) => {
    ctx.fillStyle = color;
    for (let i = Math.floor(offset / 4); i * 4 - offset < W; i++) {
      const x = i * 4;
      const height = base + Math.round(a1 * Math.sin(x / f1) + a2 * Math.sin(x / f2));
      if (height > 0) ctx.fillRect(snap(x - offset), GY - height, 4 + 1 / k, height);
    }
  };

  ctx.setTransform(k, 0, 0, k, 0, 0);
  ctx.imageSmoothingEnabled = false;
  ctx.fillStyle = `rgb(${mix(mix(air.clear, air.glare, glare), air.rain, wet).map(Math.round).join()})`;
  ctx.fillRect(0, 0, W, h);

  ctx.save();
  // Лише під час бігу: інакше за вікном «Кінець гри» сцена застигла б зсунутою.
  ctx.translate(world && world.shake > 0 && running && !reduce ? Math.round(Math.sin(t * 90) * 2) : 0, oy);

  if (night) {
    ctx.fillStyle = details.star;
    ctx.globalAlpha = 1 - wet * 0.85;
    (world?.stars ?? START_STARS).forEach(([x, y], i) =>
      ctx.fillRect(snap(wrap(x - d * 0.05, W)), Math.round(y) - oy, i % 3 ? 1 : 2, i % 3 ? 1 : 2),
    );
    ctx.globalAlpha = 1;
  }

  // Сонце вдень, місяць уночі: у дощ ховається, після дощу яскравішає.
  const orbX = W * 0.7;
  const orbY = 62 - oy;
  const glow = 1 - wet;
  for (let i = 3; i > 0; i--) {
    ctx.globalAlpha = glow * (night ? 0.05 + 0.05 * glare : 0.12 + 0.22 * glare);
    disc(orbX, orbY, 16 + i * (5 + glare * 15), colors.halo);
  }
  ctx.globalAlpha = glow;
  disc(orbX, orbY, 14, colors.orb);
  if (night) disc(orbX + 6, orbY - 4, 11, details.moonShade);
  else {
    for (let i = 0; i < 8; i++) {
      const angle = (i * Math.PI) / 4;
      const q = 21 + glare * 5;
      ctx.fillStyle = colors.orb;
      ctx.fillRect(Math.round((orbX + Math.cos(angle) * q) / 2) * 2 - 2, Math.round((orbY + Math.sin(angle) * q) / 2) * 2 - 2, 4, 4);
    }
  }
  ctx.globalAlpha = 1;

  CLOUDS.forEach(([cx, cy, size, speed, tone], i) => {
    const extra = i > 3;
    if (extra && wet <= 0) return;
    const w = 26 * size;
    const x = snap(wrap(cx * (W + w) - d * speed - t * 2, W + w) - w);
    const y = Math.round(32 + cy * Math.max(30, skyH - 120)) - oy;
    ctx.globalAlpha = extra ? wet : 1;
    ctx.drawImage(images[`cloud${night ? "Night" : "Day"}${tone}`], x, y, w, 9 * size);
    if (wet > 0) {
      ctx.globalAlpha = wet;
      ctx.drawImage(images[night ? "cloudNightRain" : "cloudDayRain"], x, y, w, 9 * size);
    }
    ctx.globalAlpha = 1;
  });
  hills(d * 0.12, 26, 10, 61, 6, 23, colors.hillsFar);
  hills(d * 0.3, 10, 8, 37, 5, 13, colors.hillsNear);

  // Дощ за перешкодами, щоб їх завжди було добре видно.
  const pour = Math.max(0, wet * 2 - 1);
  if (pour > 0 && !reduce) {
    ctx.fillStyle = colors.rain;
    ctx.globalAlpha = pour * 0.5;
    for (const [a, b, speed] of DROPS) {
      ctx.fillRect(snap(wrap(a * W - d * 0.35 - t * 30, W)), snap(((b * skyH + t * speed) % skyH) - oy), 1.5, 6);
    }
    for (let i = 0; i < 9; i++) {
      const phase = t * 3 + i * 0.37;
      ctx.fillRect(snap(wrap(i * 41 + Math.floor(phase) * 67 - d, W)), GY - 2 - Math.round((phase % 1) * 3), 2, 2);
    }
    ctx.globalAlpha = 1;
  }

  ctx.fillStyle = colors.grass;
  ctx.fillRect(0, GY, W, 4);
  ctx.fillStyle = colors.ground;
  ctx.fillRect(0, GY + 4, W, h);
  ctx.fillStyle = colors.pebble;
  for (let i = Math.floor(d / 16), x = snap(i * 16 - d); x < W; i++, x += 16) ctx.fillRect(x, GY + 9 + (i & 1) * 6, 4, 2);
  ctx.fillStyle = colors.grassBlade;
  for (let i = Math.floor(d / 8), x = snap(i * 8 - d); x < W; i++, x += 8) ctx.fillRect(x + (i & 1 ? 3 : 0), GY - 2, 2, 2);

  if (world) drawRun(world);
  else ctx.drawImage(foxAir > 0 ? images.foxJ : images.foxA, 40, Math.round(GY - 30 - foxAir * 70), 44, 30);
  ctx.restore();
  if (world) drawPanel(world);

  /** Перешкоди, звірі, лисичка й написи над ними. */
  function drawRun(world: World) {
    for (const o of world.obs) ctx.drawImage(images[o.k], snap(o.x), GY - o.h, o.w, o.h);
    for (const it of world.items) {
      const x = snap(it.x);
      const y = snap(it.y);
      if (it.k === "coin") ctx.drawImage(Math.floor(t * 6 + it.x / 40) % 4 === 0 ? images.coinB : images.coinA, x, y, 14, 14);
      else if (it.k === "hen") ctx.drawImage(images.hen, x, y, 28, 28);
      else if (it.k === "rab") {
        ctx.globalAlpha = it.miss ? 0.55 : 1;
        ctx.drawImage(Math.floor(it.ph * 0.6) % 2 ? images.rabB : images.rabA, x, y, 32, 28);
        ctx.globalAlpha = 1;
      } else if (it.warn <= 0) ctx.drawImage(Math.floor(it.ph) % 2 ? images.wolfB : images.wolfA, x, y, 52, 30);
    }

    const { fox } = world;
    const pose = !fox.ground ? images.foxJ : Math.floor(t * 10) % 2 ? images.foxB : images.foxA;
    if (!(world.inv > 0 && Math.floor(world.inv * 12) % 2)) ctx.drawImage(pose, fox.x, snap(fox.y), 44, 30);

    ctx.textAlign = "center";
    ctx.font = font(800, 12);
    for (const p of world.pops) {
      ctx.globalAlpha = 1 - p.t / 0.9;
      ctx.fillStyle = popColors[p.color];
      ctx.fillText(p.text === "escaped" ? texts.escaped : p.text, p.x, p.y - p.t * 24);
      ctx.globalAlpha = 1;
    }
    if (!world.jumped && t < 6) {
      ctx.font = font(700, 12);
      ctx.fillStyle = colors.text;
      ctx.fillText(touch ? texts.tipTouch : texts.tipKey, W / 2, GY - 62);
    }
    if (world.banner > 0) {
      ctx.globalAlpha = Math.min(1, world.banner);
      ctx.fillStyle = details.banner;
      ctx.fillRect(W / 2 - 120, 26 - oy, 240, 32);
      ctx.fillStyle = details.bannerTitle;
      ctx.font = font(800, 12);
      ctx.fillText(texts.warn1, W / 2, 39 - oy);
      ctx.fillStyle = details.bannerText;
      ctx.font = font(600, 11);
      ctx.fillText(texts.warn2, W / 2, 53 - oy);
      ctx.globalAlpha = 1;
    }
  }

  /** Сердечка, час, монетки й пауза. */
  function drawPanel(world: World) {
    for (let i = 0; i < 3; i++) ctx.drawImage(i < world.lives ? images.heart : images.heartE, 8 + i * 18, 8, 14, 12);
    ctx.textAlign = "right";
    ctx.font = font(800, 15);
    ctx.fillStyle = colors.text;
    ctx.fillText(String(world.coins), W - 30, 20);
    ctx.drawImage(images.coinA, W - 24, 8, 14, 14);
    ctx.textAlign = "center";
    ctx.font = font(500, 11);
    ctx.fillStyle = colors.textMuted;
    // У навчанні часу немає: це не забіг.
    if (!world.lesson) ctx.fillText(formatTime(t), TIME_X, 19);
    if (!running) return;
    const x = pauseX(world.lesson !== null);
    ctx.fillRect(x - 4.5, 10, 3, 10);
    ctx.fillRect(x + 1.5, 10, 3, 10);
  }
}
