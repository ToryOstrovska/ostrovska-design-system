/**
 * Мітка `data-page-scrolled` на `<html>`, коли сторінку прокручено: шапка вгорі прозора (Navigation.css), і без мітки
 * текст просвічував би крізь неї, поки React ще не запустився (повільна мережа, оновлення посеред сторінки).
 */
export const pageScrolledScript = `(function(){var d=document.documentElement,f=function(){d.toggleAttribute("data-page-scrolled",scrollY>0)};addEventListener("scroll",f,{passive:true});f()})()`;
