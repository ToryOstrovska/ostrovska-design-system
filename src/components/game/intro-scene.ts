import { paintIntroFigures } from "./intro-figures";
import { introScene as colors } from "./palette";

/*
  Сцена інтро: дощова зупинка, лисичка з парасолькою, вантажівка забирає її й везе в гру. Лише малювання, без React і
  без часу: `frame(t)` малює мить `t`. Час – секунди розкадровки, 0…2,1; скільки це справжніх секунд, вирішує `INTRO_SPEED`.
*/

/** Розкадровка на 2,4 с іде за 6 с. */
export const INTRO_SPEED = 2.4 / 6;
/** Екран розсипається на блоки: відтепер видно гру, напису й кнопки вже немає. */
export const INTRO_REVEAL = 1.82;
/** Усі блоки зникли, далі гра. */
export const INTRO_END = 2.1;

/** Рівень дороги, місце зупинки вантажівки й верх її кузова, у пікселях сцени. */
const GROUND = 286;
const STOP_X = 372;
const TRUCK_Y = 70;

/** Яка частина відрізка від `a` до `b` минула, 0…1. */
const span = (t: number, a: number, b: number) => Math.max(0, Math.min(1, (t - a) / (b - a)));
const easeOut = (p: number) => 1 - (1 - p) ** 3;
const easeIn = (p: number) => p * p;
const easeBoth = (p: number) => (p < 0.5 ? 2 * p * p : 1 - 2 * (1 - p) ** 2);

export function createIntroScene(canvas: HTMLCanvasElement) {
  const g = canvas.getContext("2d")!;
  const images = paintIntroFigures();
  const view = { w: 640, h: 360, scale: 1, ox: 0, oy: 0, pan: 0 };

  // Випадкові числа із сталим початком: зірки, дощ і порядок блоків щоразу ті самі.
  let seed = 11;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const stars = Array.from({ length: 34 }, () => ({
    x: random(),
    y: random(),
    size: random() < 0.35 ? 6 : 4,
    color: colors.stars[Math.floor(random() * 3)],
    alpha: 0.5 + random() * 0.4,
  }));
  const drops = Array.from({ length: 90 }, () => [random(), random()]);
  const order = Array.from({ length: 4096 }, () => random());

  const sprite = (image: HTMLCanvasElement, x: number, y: number, size: number) =>
    g.drawImage(image, Math.round(x), Math.round(y), image.width * size, image.height * size);

  /** Розмір полотна за розміром на екрані. Після нього кадр треба намалювати знову. */
  function fit() {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    const density = Math.min(2, window.devicePixelRatio || 1);
    const ratio = w / h;
    view.w = ratio < 1 ? Math.max(392, 640 * ratio) : Math.max(640, 360 * ratio);
    view.h = view.w / ratio;
    view.scale = (w * density) / view.w;
    canvas.width = Math.round(w * density);
    canvas.height = Math.round(h * density);
    view.ox = Math.max(0, (view.w - 640) / 2);
    view.oy = Math.max(0, view.h * 0.74 - GROUND);
    view.pan = Math.max(0, 560 - view.w);
  }

  function truck(x: number, withFox: boolean, distance: number) {
    sprite(withFox ? images.truckFox : images.truckEmpty, x, TRUCK_Y, 6);
    // Колеса крутяться: темні позначки на білому кільці, два кадри.
    const marks =
      Math.floor(distance / 14) % 2
        ? [[6, -12, 6, 6], [6, 6, 6, 6], [-12, 6, 6, 6], [-12, -12, 6, 6]]
        : [[12, -6, 6, 12], [-18, -6, 6, 12], [-6, 12, 12, 6], [-6, -18, 12, 6]];
    g.fillStyle = colors.wheelMark;
    for (const wheel of [102, 414, 492]) for (const [dx, dy, w, h] of marks) g.fillRect(Math.round(x) + wheel + dx, TRUCK_Y + 240 + dy, w, h);
  }

  /** Світло фар сходинками по 6 px. */
  function headlights(truckX: number, length: number) {
    const x = Math.round(truckX) + 48;
    const y = TRUCK_Y + 176;
    for (let i = 0; i < length; i += 12) {
      g.fillStyle = `rgba(${colors.beam.join()},${(0.26 * (1 - i / 330)).toFixed(3)})`;
      const half = 6 + Math.floor(i / 24) * 6;
      const top = y - half;
      const bottom = Math.min(GROUND + 30, y + half + Math.floor(i / 40) * 6);
      g.fillRect(x - i - 12, top, 12, bottom - top);
    }
  }

  function frame(t: number) {
    const { w, h } = view;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, canvas.width, canvas.height);
    g.setTransform(view.scale, 0, 0, view.scale, 0, 0);
    g.imageSmoothingEnabled = false;
    g.fillStyle = colors.sky;
    g.fillRect(0, 0, w + 1, h + 1);
    for (const star of stars) {
      g.globalAlpha = star.alpha;
      g.fillStyle = star.color;
      g.fillRect(Math.round(star.x * w), Math.round(star.y * (view.oy + 190)), star.size, star.size);
    }
    g.globalAlpha = 1;

    // Камера: на телефоні зсувається до вантажівки, наприкінці наближається.
    const go = span(t, 1.26, 1.84);
    const zoom = 1 + (Math.max(2.6, h / 250) - 1) * easeIn(go);
    const cx = w / 2 - view.ox + view.pan * easeBoth(span(t, 0.5, 0.95));
    const cy0 = h / 2 - view.oy;
    const cy = cy0 + (TRUCK_Y + 110 - cy0) * easeIn(go);
    g.save();
    g.translate(w / 2, h / 2);
    g.scale(zoom, zoom);
    g.translate(-cx, -cy);

    const left = cx - w;
    const right = cx + w;
    g.fillStyle = colors.road;
    g.fillRect(left, GROUND, right - left, h);
    g.fillStyle = colors.roadLine;
    for (let x = Math.floor(left / 64) * 64 + 8; x < right; x += 64) g.fillRect(x, 323, 32, 4);
    g.globalAlpha = 0.6;
    sprite(images.torii, 474, 190, 6);
    g.globalAlpha = 1;

    const from = cx + w / 2 + 40;
    let truckX = from - (from - STOP_X) * easeOut(span(t, 0.56, 0.96));
    truckX -= (STOP_X - (cx - 375)) * easeIn(go);
    if (t > 0.4) headlights(truckX, 300 * easeOut(span(t, 0.4, 0.62)));
    sprite(images.stop, 20, 136, 6);

    // Лисичка чекає, складає парасольку й стрибає в кабіну.
    const hop = span(t, 0.98, 1.24);
    if (hop <= 0) {
      sprite(images.umb, 260, 150 - (t > 0.4 && t < 0.5 ? 4 : 0), 10);
      sprite(images.fox, 276, 206, 84 / 18);
    }
    if (t > 0.56) truck(truckX, hop >= 1, truckX + 2000);
    if (hop > 0 && hop < 1) {
      const x = 276 + (truckX + 63 - 276) * hop;
      const y = 206 - 72 * hop - Math.sin(hop * Math.PI) * 46;
      sprite(images.umbClosed, x + 78, y - 6, 7);
      sprite(images.fox, x, y, 84 / 18);
    }
    if (go > 0) {
      g.fillStyle = colors.speedLine;
      for (let i = 0; i < 5; i++) g.fillRect(Math.round(truckX) + 576, 90 + i * 30, 24 + (i % 2) * 24, 6);
    }
    g.restore();

    // Дощ рухається кроками.
    g.fillStyle = colors.rain;
    const step = Math.floor(t * 30) / 30;
    for (const [x, y] of drops) {
      const fall = ((y * (h + 20) + step * 520) % (h + 20)) - 12;
      g.fillRect(Math.round((x * w) / 4) * 4, Math.round(fall / 4) * 4, 4, 12);
    }

    // Піксельний перехід: кожен блок зникає один раз.
    const gone = span(t, INTRO_REVEAL, INTRO_END);
    if (gone <= 0) return;
    const block = Math.max(36, w / 18);
    let i = 0;
    for (let y = 0; y < h; y += block) {
      for (let x = 0; x < w; x += block) {
        if (order[i++ % order.length] < gone * 1.001) g.clearRect(x - 0.5, y - 0.5, block + 1, block + 1);
      }
    }
  }

  return { fit, frame };
}
