/*
  «Приземлення» лисички в плиту логотипа: один раз за сесію, на першій відкритій сторінці (Figma 441:149701).
  Чи грати, вирішує скрипт у <head> ще до першого кадру: мітка на <html> ховає лисичку в плиті (components/Navigation/Landing.css).
  Заставки перед сайтом немає: зміст видно одразу.
*/

/** Ключ у sessionStorage: у цій вкладці лисичка вже приземлилася. */
export const FOX_LANDED_KEY = "fox-landed";

/** Мітка на <html>: приземлення ще триває. Знімає її components/Navigation/landing-run.ts. */
export const FOX_LANDING_ATTRIBUTE = "data-fox-landing";

/**
 * Скрипт для <head> у layout, поруч зі скриптом теми. Ключ пишеться одразу, і з reduced-motion теж.
 * Сховище недоступне — мітки немає, лисичка на місці: інакше вона падала б на кожній сторінці.
 */
export const foxLandingScript = `(function(){try{if(sessionStorage.getItem("${FOX_LANDED_KEY}"))return;sessionStorage.setItem("${FOX_LANDED_KEY}","1");if(matchMedia("(prefers-reduced-motion: no-preference)").matches)document.documentElement.setAttribute("${FOX_LANDING_ATTRIBUTE}","")}catch(e){}})()`;
