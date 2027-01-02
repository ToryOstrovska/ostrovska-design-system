import type { CSSProperties, ReactNode } from "react";
import "./HomeToolsPictures.css";

/**
 * Рух однієї фігури: назва (`@keyframes tool-…` у HomeToolsPictures.css), тривалість і затримка від старту малюнка, мс.
 * `null` — лінія, що малюється (клас `tool-draw`).
 */
function move(name: string | null, time: number, delay = 0) {
  return { ...(name && { "--tool-move": `tool-${name}` }), "--tool-time": `${time}ms`, "--tool-delay": `${delay}ms` } as CSSProperties;
}

/** Розмір і заокруглення — як у картинки, що стояла тут раніше. Декор: усе каже назва поруч. */
function Picture({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 160 130"
      aria-hidden="true"
      className="tool-picture h-auto w-26 shrink-0 self-start rounded-field md:w-full"
    >
      {children}
    </svg>
  );
}

const Figjam = () => (
  <Picture>
    <rect width="160" height="130" fill="#BFDDE0" />
    <g stroke="#1F1B16" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
      <rect className="tool-shape" style={move("fade", 250)} x="18" y="16" width="124" height="96" rx="5" fill="#FFFDF7" />
      <rect className="tool-shape" style={move("stick", 350, 200)} x="30" y="28" width="34" height="32" fill="#F2B632" />
      <rect className="tool-shape" style={move("stick", 350, 400)} x="74" y="28" width="34" height="32" fill="#E9742B" />
      <rect className="tool-shape" style={move("stick", 350, 600)} x="30" y="68" width="34" height="32" fill="#A9B97A" />
      <g className="tool-shape" style={move("glass", 800, 850)}>
        <path d="M116 88l18 22" strokeWidth="8" />
        <circle cx="102" cy="74" r="18" fill="#DDF0F2" />
      </g>
      <path className="tool-shape tool-draw" style={move(null, 250, 1650)} pathLength="1" d="M95 74l6 6 10-12" fill="none" />
    </g>
  </Picture>
);

const Figma = () => (
  <Picture>
    <rect width="160" height="130" fill="#F3D9A8" />
    <g stroke="#1F1B16" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
      <rect className="tool-shape" style={move("fade", 250)} x="14" y="18" width="104" height="94" rx="4" fill="#2F6075" />
      <g fill="none" stroke="#FFFDF7">
        <path className="tool-shape tool-draw" style={move(null, 500, 350)} pathLength="1" d="M28 56l8-18h60l8 18z" />
        <path className="tool-shape tool-draw" style={move(null, 450, 800)} pathLength="1" d="M34 56v42h64V56" />
        <path className="tool-shape tool-draw" style={move(null, 250, 1200)} pathLength="1" d="M42 66h22v18H42z" />
        <path className="tool-shape tool-draw" style={move(null, 250, 1400)} pathLength="1" d="M74 98V66h14v32" />
      </g>
      <g className="tool-shape" style={move("pencil", 1550, 250)}>
        <path d="M130 24h16v66l-8 18-8-18z" fill="#E9742B" />
        <path d="M130 90h16" fill="none" />
      </g>
    </g>
  </Picture>
);

const ClaudeCode = () => (
  <Picture>
    <rect width="160" height="130" fill="#CFE0C3" />
    <rect y="108" width="160" height="22" fill="#8A9A5B" />
    <g stroke="#1F1B16" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
      <rect className="tool-shape" style={move("rise", 400)} x="26" y="46" width="108" height="68" fill="#FFFDF7" />
      <g className="tool-shape" style={move("fade", 250, 600)}>
        <rect x="36" y="62" width="46" height="36" fill="#BFDDE0" />
      </g>
      <rect className="tool-shape" style={move("rise", 250, 800)} x="42" y="78" width="12" height="20" fill="#F2B632" />
      <circle className="tool-shape" style={move("rise", 250, 950)} cx="68" cy="88" r="8" fill="#C8452F" />
      <rect className="tool-shape" style={move("fade", 200, 600)} x="98" y="62" width="26" height="52" fill="#4A3524" />
      <rect className="tool-shape tool-door-closed" style={move("closed", 950, 600)} x="98" y="62" width="26" height="52" fill="#C98F4E" />
      <path className="tool-shape tool-door-leaf" style={move("leaf", 250, 1480)} d="M98 62l-9 7v50l9-5z" fill="#C98F4E" />
      <g className="tool-shape" style={move("drop", 400, 300)}>
        <path d="M26 20h108l10 30H16z" fill="#E9742B" />
        <path d="M48 20h21l-2 30H42zM91 20h22l5 30H93z" fill="#FFFDF7" />
      </g>
    </g>
  </Picture>
);

const N8n = () => (
  <Picture>
    <rect width="160" height="130" fill="#F0C9B0" />
    <rect y="108" width="160" height="22" fill="#B9694A" />
    <g stroke="#1F1B16" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
      <g className="tool-shape" style={move("fade", 300)}>
        <rect x="10" y="78" width="84" height="20" rx="10" fill="#4A4238" />
        <g fill="#EDE2CC">
          <circle cx="22" cy="88" r="5" />
          <circle cx="52" cy="88" r="5" />
          <circle cx="82" cy="88" r="5" />
        </g>
        <path d="M26 98v18M78 98v18" fill="none" />
      </g>
      <g className="tool-shape" style={move("rise", 350, 150)}>
        <rect x="108" y="18" width="42" height="98" rx="4" fill="#2F6075" />
        <path d="M108 50h42M108 83h42" fill="none" />
      </g>
      <g className="tool-shape" style={move("mail", 900, 450)}>
        <rect x="20" y="44" width="50" height="34" fill="#FFFDF7" />
        <path d="M20 44l25 19 25-19" fill="none" />
      </g>
      <path className="tool-shape" style={move("arrow", 250, 1300)} d="M80 60h16M90 54l7 6-7 6" fill="none" />
      <g stroke="#F2B632" strokeWidth="5">
        <path className="tool-shape tool-draw" style={move(null, 200, 1450)} pathLength="1" d="M119 34h20" />
        <path className="tool-shape tool-draw" style={move(null, 200, 1600)} pathLength="1" d="M119 67h20" />
        <path className="tool-shape tool-draw" style={move(null, 200, 1750)} pathLength="1" d="M119 100h20" />
      </g>
    </g>
  </Picture>
);

/**
 * Малюнки «Чим я працюю» в порядку пунктів словника (`home.tools.items`). Без руху — готові; коли і як вони оживають —
 * HomeToolsMotion.tsx і HomeToolsPictures.css. Кольори ілюстрацій не токенізуються, однакові в обох темах.
 */
export const toolPictures = [Figjam, Figma, ClaudeCode, N8n];
