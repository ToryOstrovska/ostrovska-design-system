/*
  «Приземлення» лисички в плиту логотипа: коли людина зайшла на сайт ззовні, на будь-якій сторінці (Figma 441:149701).
  Чи грати, вирішує скрипт у <head> ще до першого кадру: мітка на <html> ховає лисичку в плиті (components/Navigation/Landing.css).
  У браузері нічого не зберігаємо: «захід ззовні» видно з типу навігації й document.referrer.
  Заставки перед сайтом немає: зміст видно одразу.
*/

/** Мітка на <html>: приземлення ще триває. Знімає її components/Navigation/landing-run.ts. */
export const FOX_LANDING_ATTRIBUTE = "data-fox-landing";

/**
 * Скрипт для <head> у layout, поруч зі скриптом теми. Ставить мітку, лише якщо:
 * - рух дозволено;
 * - це звичайний перехід ("navigate"), а не оновлення чи «назад / вперед»;
 * - document.referrer порожній (нова вкладка, закладка, набрана адреса) або з іншого сайту.
 * Переходи через next/link сторінку не перезавантажують, тож і скрипт не виконується.
 * Типу навігації немає — помилку ловить catch: мітки немає, лисичка на місці.
 */
export const foxLandingScript = `(function(){try{if(!matchMedia("(prefers-reduced-motion: no-preference)").matches)return;if(performance.getEntriesByType("navigation")[0].type!=="navigate")return;var r=document.referrer;if(r&&new URL(r).origin===location.origin)return;document.documentElement.setAttribute("${FOX_LANDING_ATTRIBUTE}","")}catch(e){}})()`;
