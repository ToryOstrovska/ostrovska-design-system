/*
  Поява вмісту (docs/motion.md, «Перший екран» і «Поява при гортанні»). Поки обгортка MotionMain не запустилась, блоки
  data-reveal ховає CSS (src/components/motion/MotionMain.css), і лише за міткою на <html>. Мітку ставить скрипт у <head> до першого
  кадру: блимання немає, а без JavaScript немає й мітки, тож усе видно.
*/

/**
 * `wait` — сторінка чекає на MotionMain; `on` — він працює; `off` — не дочекалися, вміст уже показано.
 * Лише `wait` і `on` щось ховають.
 */
export const MOTION_ATTRIBUTE = "data-motion";

/** Обгортка, всередині якої діють data-enter, data-reveal і data-line. */
export const MOTION_SCOPE = "data-motion-scope";

/** Скільки чекати на код (мс): повільна мережа чи помилка не мають лишити сторінку порожньою. */
const PATIENCE = 3000;

export const motionScript = `(function(){var d=document.documentElement;d.setAttribute("${MOTION_ATTRIBUTE}","wait");setTimeout(function(){if(d.getAttribute("${MOTION_ATTRIBUTE}")==="wait"&&document.querySelector("[${MOTION_SCOPE}]"))d.setAttribute("${MOTION_ATTRIBUTE}","off")},${PATIENCE})})()`;
