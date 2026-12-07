import { useId } from "react";
import foxPixel from "@/assets/fox-pixel.svg";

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

/** Рядки «#» → один path: сусідні пікселі в ряду зливаються в смужку. */
function pixelPath(rows: string[], cell: number) {
  return rows
    .flatMap((row, y) =>
      [...row.matchAll(/#+/g)].map((run) => {
        const x = (run.index ?? 0) * cell;
        const width = run[0].length * cell;
        return `M${x} ${y * cell}h${width}v${cell}h-${width}z`;
      }),
    )
    .join("");
}

/**
 * Край на всю ширину: візерунок у <pattern>, заливка — currentColor (text-ink).
 * id візерунків — через useId: край є і у футері, і в закритому меню, а однакові id зламали б заливку.
 */
function PixelEdge({ compact }: { compact: boolean }) {
  const id = useId();
  return (
    <svg className="absolute inset-x-0 bottom-0 h-6 w-full" shapeRendering="crispEdges">
      <defs>
        <pattern id={`${id}-small`} width="390" height="24" patternUnits="userSpaceOnUse">
          <path d={pixelPath(edgeMobile, 6)} fill="currentColor" />
        </pattern>
        {!compact && (
          <pattern id={`${id}-wide`} width="1440" height="24" patternUnits="userSpaceOnUse">
            <path d={pixelPath(edgeWide, 8)} fill="currentColor" />
          </pattern>
        )}
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id}-small)`} className={compact ? undefined : "md:hidden"} />
      {!compact && <rect width="100%" height="100%" fill={`url(#${id}-wide)`} className="hidden md:block" />}
    </svg>
  );
}

const foxStyles = {
  /** 32 px (375) → 40 px (з 768). На 1024 її в макеті немає — ховаємо до xl. */
  page: {
    fox: "right-4 bottom-0.5 size-8 md:right-6 md:size-10 lg:hidden xl:right-28 xl:block",
    tailTop: "-top-4.5 left-1 size-1.5 md:left-11 md:size-2",
    tailBottom: "-top-3 left-2.5 size-1.5 md:-top-2.5 md:left-13 md:size-2",
  },
  /** Мобільне меню: 32 px на всіх ширинах, 80 px від правого краю. */
  compact: {
    fox: "right-20 bottom-0 size-8",
    tailTop: "-top-3.5 left-9 size-1.5",
    tailBottom: "-top-2 left-10.5 size-1.5",
  },
} as const;

/** Піксельна лисичка на краю з двома пікселями «хвостика бульбашки» біля неї (як у макеті). */
function PixelFox({ variant }: { variant: keyof typeof foxStyles }) {
  const styles = foxStyles[variant];
  return (
    <div className={`absolute ${styles.fox}`}>
      <svg viewBox="0 0 18 18" className="size-full" shapeRendering="crispEdges">
        <use href={`${foxPixel.src}#fox`} />
      </svg>
      <span className={`absolute bg-ink ${styles.tailTop}`} />
      <span className={`absolute bg-ink ${styles.tailBottom}`} />
    </div>
  );
}

export interface PixelFooterStripProps {
  /** `page` — футер сторінки (міняється з шириною екрана), `compact` — мобільне меню (завжди дрібні пікселі). */
  variant?: keyof typeof foxStyles;
  /** Додаткові класи на смужку (напр. бічні поля сторінки). */
  className?: string;
  /** Класи на внутрішній контейнер, від правого краю якого стоїть лисичка. */
  innerClassName?: string;
}

/**
 * Піксельний край з лисичкою над смугою `bg-ink`: футер сторінки й мобільне меню. Лише декор (`aria-hidden`).
 * Висота 64: край 24 px унизу, над ним місце для лисички. Саму смугу з текстом ставить той, хто його використовує.
 */
export function PixelFooterStrip({ variant = "page", className, innerClassName }: PixelFooterStripProps) {
  return (
    <div
      aria-hidden="true"
      className={["relative h-16 shrink-0 overflow-hidden text-ink", className].filter(Boolean).join(" ")}
    >
      <PixelEdge compact={variant === "compact"} />
      <div className={["relative h-full", innerClassName].filter(Boolean).join(" ")}>
        <PixelFox variant={variant} />
      </div>
    </div>
  );
}
