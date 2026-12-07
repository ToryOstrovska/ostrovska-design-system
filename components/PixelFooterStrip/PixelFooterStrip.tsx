import { useId } from "react";
import foxPixel from "@/assets/fox-pixel.svg";
import { pixelPath } from "@/lib/pixel-path";

/*
  Піксельний край над смугою футера (макет: «Піксельний край»). Кожен рядок — ряд пікселів,
  «#» — піксель кольору ink. Візерунок повторюється по ширині, тож край завжди рівно на ширину екрана.
  375: пікселі 6 px, 4 ряди (візерунок 390 px); з 768: пікселі 8 px, 3 ряди (візерунок 1440 px). Висота обох — 24 px.
*/
const edgeMobile = [
  "#.#.#........#.#......................##.....#..................#",
  "#..###.#......#...#.#....##.#....##.....##..##....#......###....#",
  ".#####.#..#..##.##..#.###.#..###.#####..#.#.####....#..##.#.#.#..",
  "###.##...#..###..##.##.#########.#######.#.#########.#####.####.#",
];
const edgeWide = [
  "##.................##......#..#....#.............#..#..#....#.#..............###..................#...##...#...#.......#..........##.............#.........##...#...#.#...#.....#..#",
  "#.#.##.#.....#...#.#....#..#...#...#.....##.#..#.#...#....###.###.......#..##....###.#.....##..#...#....##....##.#.##.#.#..###..#..#..##....##.#..########.#.#.#..#.##.#...#...#.##.",
  "..####.#.##......#######.####.#############.#################.##..##...##.##.#.##.##.##..###.#####.####..##...#########.#####...##.###.##.#####..##..#.####.##.##.#...##..####...###",
];

const edgePaths = { small: pixelPath(edgeMobile, 6), wide: pixelPath(edgeWide, 8) };

/** Один візерунок — один path, далі його копії впритул (`<use>`), поки не вистачить на найширший екран. */
function EdgeRow({ id, d, width, copies, className }: { id: string; d: string; width: number; copies: number; className?: string }) {
  return (
    <g className={className}>
      <path id={id} d={d} />
      {Array.from({ length: copies - 1 }, (_, index) => (
        <use key={index} href={`#${id}`} x={width * (index + 1)} />
      ))}
    </g>
  );
}

/**
 * Край на всю ширину, заливка — currentColor (text-ink). Не `<pattern>`: його плитку браузер малює растром,
 * і на дробовому DPR (2.625) по її краях видно тонкі лінії. Зайве праворуч обрізає `overflow-x-clip` смужки,
 * а нижній rect заходить на 1 px на смугу футера, щоб і на стику не було щілини.
 * id — через useId: край є і у футері, і в закритому меню.
 */
function PixelEdge({ compact }: { compact: boolean }) {
  const id = useId();
  return (
    <svg className="absolute inset-x-0 bottom-0 h-6 w-full fill-current" overflow="visible" shapeRendering="crispEdges">
      <EdgeRow id={`${id}-small`} d={edgePaths.small} width={390} copies={2} className={compact ? undefined : "md:hidden"} />
      {!compact && <EdgeRow id={`${id}-wide`} d={edgePaths.wide} width={1440} copies={3} className="hidden md:block" />}
      <rect y="24" width="100%" height="1" />
    </svg>
  );
}

const foxStyles = {
  /** 32 px (375) → 40 px (з 768). Місце — як у макеті: під правим краєм бульбашки гри. */
  page: {
    fox: "right-12 bottom-0.5 size-8 md:right-22 md:size-10 xl:right-28",
    tail: "-top-4.5 left-9 size-3 md:left-11 md:size-4",
  },
  /** Мобільне меню: 32 px на всіх ширинах, 80 px від правого краю. */
  compact: {
    fox: "right-20 bottom-0 size-8",
    tail: "-top-3.5 left-9 size-3",
  },
} as const;

/** Піксельна лисичка на краю і, якщо треба, «хвостик бульбашки» біля неї: два пікселі навскіс, один path. */
function PixelFox({ variant, tail }: { variant: keyof typeof foxStyles; tail: boolean }) {
  const styles = foxStyles[variant];
  return (
    <div className={`absolute ${styles.fox}`}>
      <svg viewBox="0 0 18 18" className="size-full" shapeRendering="crispEdges">
        <use href={`${foxPixel.src}#fox`} />
      </svg>
      {tail && (
        <svg viewBox="0 0 2 2" className={`absolute fill-current ${styles.tail}`} shapeRendering="crispEdges">
          <path d="M0 0h1v1h1v1h-1v-1h-1z" />
        </svg>
      )}
    </div>
  );
}

export interface PixelFooterStripProps {
  /** `page` — футер сторінки (міняється з шириною екрана), `compact` — мобільне меню (завжди дрібні пікселі). */
  variant?: keyof typeof foxStyles;
  /** Піксельний «хвостик бульбашки» біля лисички. У футері — лише разом із бульбашкою гри. */
  tail?: boolean;
  /** Додаткові класи на смужку (напр. бічні поля сторінки). */
  className?: string;
  /** Класи на внутрішній контейнер, від правого краю якого стоїть лисичка. */
  innerClassName?: string;
}

/**
 * Піксельний край з лисичкою над смугою `bg-ink`: футер сторінки й мобільне меню. Лише декор (`aria-hidden`).
 * Висота 64: край 24 px унизу, над ним місце для лисички. Саму смугу з текстом ставить той, хто його використовує.
 */
export function PixelFooterStrip({ variant = "page", tail = true, className, innerClassName }: PixelFooterStripProps) {
  return (
    <div
      aria-hidden="true"
      className={["relative h-16 shrink-0 overflow-x-clip text-ink", className].filter(Boolean).join(" ")}
    >
      <PixelEdge compact={variant === "compact"} />
      <div className={["relative h-full", innerClassName].filter(Boolean).join(" ")}>
        <PixelFox variant={variant} tail={tail} />
      </div>
    </div>
  );
}
