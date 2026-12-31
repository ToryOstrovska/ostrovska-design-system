import { pixelPath } from "@/lib/pixel-path";
import { spriteSize, sprites, type SpriteName } from "./sprites";

/** Квадрат, у який вписано спрайт, px. */
const SIZE = 44;

/** Спрайт гри поруч із текстом: той самий малюнок, що й на полотні, по одному контуру на колір. Декор. */
export function SpriteIcon({ name }: { name: SpriteName }) {
  const { w, h } = spriteSize(name);
  const { rows, colors } = sprites[name];
  // Піксель – ціле число половинок: на екранах 2x краї рівні.
  const pixel = Math.floor(Math.min((SIZE * 2) / w, (SIZE * 2) / h)) / 2;
  const letters = Object.keys(colors).filter((letter) => rows.some((row) => row.includes(letter)));

  return (
    <span aria-hidden="true" className="flex size-11 shrink-0 items-center justify-center">
      <svg width={w * pixel} height={h * pixel} viewBox={`0 0 ${w} ${h}`} shapeRendering="crispEdges">
        {letters.map((letter) => (
          <path key={letter} fill={colors[letter]} d={pixelPath(rows.map((row) => [...row].map((cell) => (cell === letter ? "#" : ".")).join("")))} />
        ))}
      </svg>
    </span>
  );
}
