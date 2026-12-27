/*
  Мова сторінки в `<html lang>`. Сайт український, і кореневий layout один на всі сторінки, тому сервер завжди віддає
  `uk`, а справжню мову вміст має на своєму `<main lang>` (діє й без JavaScript). Для /impressum/de, /datenschutz/en тощо
  `<html lang>` ставить скрипт у <head> до показу сторінки, а після переходу між сторінками — PageLang.
*/

const PATTERN = "^/(?:impressum|datenschutz)/(de|en)/?$";

export const pageLang = (pathname: string) => pathname.match(new RegExp(PATTERN))?.[1] ?? "uk";

export const pageLangScript = `(function(){var m=location.pathname.match(new RegExp(${JSON.stringify(PATTERN)}));if(m)document.documentElement.lang=m[1]})()`;
