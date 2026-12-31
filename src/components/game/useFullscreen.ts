import { useCallback, useEffect, useState, type RefObject } from "react";

/** Старий Safari на iPad знає лише назви з `webkit`. */
type WebkitDocument = Document & { webkitFullscreenElement?: Element | null; webkitExitFullscreen?: () => void };
type WebkitElement = HTMLElement & { webkitRequestFullscreen?: () => Promise<void> | void };
type LockableOrientation = ScreenOrientation & { lock?: (orientation: "landscape") => Promise<void> };

export const FULLSCREEN_EVENTS = ["fullscreenchange", "webkitfullscreenchange"];

export const fullscreenElement = () => document.fullscreenElement ?? (document as WebkitDocument).webkitFullscreenElement ?? null;

/**
 * Повний екран для гри. `full` ставить елемент на весь екран засобами CSS (`data-full`, FoxGame.css), а де браузер уміє,
 * ще й справжній Fullscreen API: на iPhone його немає. Решта сторінки тим часом `inert` – клавіатура туди не заходить.
 */
export function useFullscreen(ref: RefObject<HTMLElement | null>) {
  const [full, setFull] = useState(false);

  const enter = useCallback(async () => {
    setFull(true);
    const element = ref.current as WebkitElement | null;
    // Без натискання (поворот телефона, Escape) браузер відмовить і напише про це в консоль: тоді вистачає CSS.
    if (element && !fullscreenElement() && navigator.userActivation?.isActive !== false) {
      try {
        await (element.requestFullscreen ? element.requestFullscreen({ navigationUI: "hide" }) : element.webkitRequestFullscreen?.());
      } catch {
        // Лишається повний екран засобами CSS.
      }
    }
    if (!fullscreenElement() || !window.matchMedia("(pointer: coarse)").matches) return;
    try {
      await (screen.orientation as LockableOrientation).lock?.("landscape");
    } catch {
      // Браузер не дає повернути екран сам: людина поверне телефон.
    }
  }, [ref]);

  const leave = useCallback(() => {
    setFull(false);
    if (!fullscreenElement()) return;
    if (document.exitFullscreen) document.exitFullscreen().catch(() => {});
    else (document as WebkitDocument).webkitExitFullscreen?.();
  }, []);

  useEffect(() => {
    if (!full) return;
    const outside: Element[] = [];
    for (let node: Element | null = ref.current; node && node !== document.body; node = node.parentElement) {
      for (const sibling of node.parentElement?.children ?? []) {
        if (sibling !== node && !sibling.matches("[inert], script, next-route-announcer")) outside.push(sibling);
      }
    }
    for (const element of outside) element.setAttribute("inert", "");
    return () => outside.forEach((element) => element.removeAttribute("inert"));
  }, [full, ref]);

  // Людина пішла зі сторінки («На головну», «назад»).
  useEffect(() => leave, [leave]);

  return { full, enter, leave };
}
