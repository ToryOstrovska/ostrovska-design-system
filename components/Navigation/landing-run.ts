import { FOX_LANDING_ATTRIBUTE } from "@/app/fox-landing";

/*
  Кінець «приземлення» лисички (Figma 441:149701 і 441:149751, docs/homepage.md, «Анімації»).
  Починає його скрипт у <head> (app/fox-landing.ts), рух малює CSS (Landing.css) з першого кадру, ще до React.
  Тут лише знімаємо мітку з <html>: коли рух скінчився або коли його треба обірвати (клік, меню, зміна ширини вікна).
*/

/** Запас (мс) до кінця анімації, якщо animationend не прийде. Як у меню. */
const END_TIMEOUT_MARGIN = 50;

/** Шар, у якому йде приземлення. */
let activeLayer: HTMLElement | null = null;
let stopWatching: (() => void) | null = null;

function isLanding() {
  return document.documentElement.hasAttribute(FOX_LANDING_ATTRIBUTE);
}

/** Одразу завершує приземлення: шар зникає, лисичка в плиті. Якщо воно не йде, нічого не робить. */
export function finishLanding() {
  stopWatching?.();
  activeLayer = null;
  document.documentElement.removeAttribute(FOX_LANDING_ATTRIBUTE);
}

/**
 * Стежить за приземленням у шарі й завершує його вчасно. Повертає функцію, що лише припиняє стежити:
 * Strict Mode перемонтовує той самий шар, і рух не має обриватися.
 */
export function watchLanding(layer: HTMLElement) {
  if (!isLanding()) return;
  // Інший шар — людина вже перейшла на іншу сторінку: вдруге лисичка не падає.
  if (activeLayer && activeLayer !== layer) {
    finishLanding();
    return;
  }
  stopWatching?.();
  activeLayer = layer;

  const running = () => layer.getAnimations({ subtree: true }).filter((animation) => animation.playState !== "finished");
  const left = running().map(
    (animation) => Number(animation.effect?.getComputedTiming().endTime ?? 0) - Number(animation.currentTime ?? 0),
  );
  // React запустився пізніше, ніж скінчився рух, або руху немає.
  if (left.length === 0) {
    finishLanding();
    return;
  }

  const startWidth = window.innerWidth;
  const onEnd = () => {
    if (running().length === 0) finishLanding();
  };
  // Лише ширина: на телефоні рядок адреси міняє висоту вікна.
  const onResize = () => {
    if (window.innerWidth !== startWidth) finishLanding();
  };
  const timer = window.setTimeout(finishLanding, Math.max(...left) + END_TIMEOUT_MARGIN);
  layer.addEventListener("animationend", onEnd);
  window.addEventListener("resize", onResize);

  const stop = () => {
    window.clearTimeout(timer);
    layer.removeEventListener("animationend", onEnd);
    window.removeEventListener("resize", onResize);
    if (stopWatching === stop) stopWatching = null;
  };
  stopWatching = stop;
  return stop;
}
