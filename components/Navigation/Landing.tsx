"use client";

import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import foxPuff from "@/assets/fox-puff.svg";
import foxRun from "@/assets/fox-run.svg";
import "./Landing.css";
import { watchLanding } from "./landing-run";

/**
 * Шар «приземлення» лисички в плиту логотипа (Figma 441:149701; рух і таймінг — Landing.css).
 * Є в HTML завжди, видно, лише поки на `<html>` є `data-fox-landing`: рух починається з першого кадру, не чекаючи React.
 * `aria-hidden`, `pointer-events: none`, без тексту: сайт готовий, нічого не «вантажиться».
 */
export function LandingLayer() {
  const layerRef = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => (layerRef.current ? watchLanding(layerRef.current) : undefined), []);

  return (
    <div ref={layerRef} aria-hidden="true" className="fox-landing">
      <div className="fox-landing__fall">
        <div className="fox-landing__grow">
          {/* Перший кадр ніжок. */}
          <Image {...spriteProps} src={foxRun} alt="" className="fox-landing__sheet" />
        </div>
      </div>
      {/* Чотири пікселі fox-puff.svg: верхні два — ліворуч від лисички, нижні два — праворуч. */}
      <Image {...spriteProps} src={foxPuff} alt="" className="fox-landing__puff fox-landing__puff--left" />
      <Image {...spriteProps} src={foxPuff} alt="" className="fox-landing__puff fox-landing__puff--right" />
    </div>
  );
}

/**
 * Спрайти — картинки, а не `<use>`, як у «Пекмені»: адресу картинки браузер бачить ще під час розбору HTML
 * і встигає завантажити її до першого кадру, коли лисичка вже падає.
 */
const spriteProps = { unoptimized: true, loading: "eager", decoding: "sync" } as const;
