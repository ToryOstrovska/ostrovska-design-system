import type { ReactNode } from "react";
import iconArrow from "@/assets/icon-arrow-up-right.svg";
import iconBehance from "@/assets/icon-behance.svg";
import iconLinkedIn from "@/assets/icon-linkedin.svg";
import iconMail from "@/assets/icon-mail.svg";
import iconTelegram from "@/assets/icon-telegram.svg";
import foxPixel from "@/assets/fox-pixel.svg";
import { pageContainer, pageGutters } from "./layout";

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

/** Край на всю ширину: візерунок у <pattern>, заливка — currentColor (text-ink). На 375 — дрібні пікселі, з md — великі. */
function PixelEdge() {
  return (
    <svg className="absolute inset-x-0 bottom-0 h-6 w-full" shapeRendering="crispEdges">
      <defs>
        <pattern id="footer-edge-mobile" width="390" height="24" patternUnits="userSpaceOnUse">
          <path d={pixelPath(edgeMobile, 6)} fill="currentColor" />
        </pattern>
        <pattern id="footer-edge-wide" width="1440" height="24" patternUnits="userSpaceOnUse">
          <path d={pixelPath(edgeWide, 8)} fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#footer-edge-mobile)" className="md:hidden" />
      <rect width="100%" height="100%" fill="url(#footer-edge-wide)" className="hidden md:block" />
    </svg>
  );
}

/**
 * Піксельна лисичка на краю з двома пікселями «хвостика бульбашки» над нею (як у макеті).
 * 32 px (375) → 40 px (з 768); праворуч у контейнері сторінки. На 1024 її в макеті немає — ховаємо до xl.
 */
function PixelFox() {
  return (
    <div className="absolute right-4 bottom-0.5 size-8 md:right-6 md:size-10 lg:hidden xl:right-28 xl:block">
      <svg viewBox="0 0 18 18" className="size-full" shapeRendering="crispEdges">
        <use href={`${foxPixel.src}#fox`} />
      </svg>
      <span className="absolute -top-4.5 left-1 size-1.5 bg-ink md:left-11 md:size-2" />
      <span className="absolute -top-3 left-2.5 size-1.5 bg-ink md:-top-2.5 md:left-13 md:size-2" />
    </div>
  );
}

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-canvas";
const newTabHint = <span className="sr-only"> (відкривається в новій вкладці)</span>;

const links: { label: string; href: string; icon: { src: string } }[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/viktoriia-ostrovska-designer", icon: iconLinkedIn },
  { label: "Email", href: "mailto:viktoriiaostrovskade@gmail.com", icon: iconMail },
  { label: "Behance", href: "https://www.behance.net/viktoriiaostrovska", icon: iconBehance },
  { label: "Telegram", href: "https://t.me/Viktoriia_Ostrovska", icon: iconTelegram },
];

function Icon({ src, size }: { src: string; size: 16 | 20 }) {
  return (
    <svg viewBox={`0 0 ${size} ${size}`} className={`shrink-0 ${size === 20 ? "size-5" : "size-4"}`} aria-hidden="true">
      <use href={`${src}#icon`} />
    </svg>
  );
}

/** Посилання футера: іконка, назва текстом, стрілка ↗. Зовнішні — у новій вкладці, пошта (mailto:) — ні. */
function FooterLink({ label, href, icon }: (typeof links)[number]): ReactNode {
  const external = !href.startsWith("mailto:");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-flex min-h-12 items-center gap-2 text-button decoration-2 underline-offset-4 hover:underline md:min-h-6 ${focusRing}`}
    >
      <Icon src={icon.src} size={20} />
      {label}
      <Icon src={iconArrow.src} size={16} />
      {external && newTabHint}
    </a>
  );
}

/**
 * Футер сторінки (макет «Футер»: 353:76875 і сусідні). Тексти й адреси — з docs/homepage.md, розділ footer.
 * Зверху — піксельний край з лисичкою (декор, aria-hidden), під ним смуга `bg-ink` з текстом `canvas`:
 * у темній темі токени міняються місцями, і смуга стає світлою, як у макеті.
 * Контур фокусу на смузі — `canvas` (колір тексту), бо `accent` на світлій смузі темної теми не дає контрасту 3:1.
 */
export function Footer() {
  return (
    <footer id="footer" className="text-ink">
      <div aria-hidden="true" className={`relative h-16 overflow-hidden ${pageGutters}`}>
        <PixelEdge />
        <div className={`relative h-full ${pageContainer}`}>
          <PixelFox />
        </div>
      </div>

      <div className={`bg-ink pt-4 pb-8 text-canvas md:pt-8 ${pageGutters}`}>
        <div className={`flex flex-col items-center gap-2 text-center md:items-start md:gap-3 md:text-left ${pageContainer}`}>
          {/* 375: два ряди по два, симетрично від центру; з 768 — один рядок. */}
          <ul className="grid grid-cols-2 gap-x-6 md:flex md:flex-wrap md:gap-x-6 md:gap-y-2">
            {links.map((link) => (
              <li key={link.label} className="odd:justify-self-end even:justify-self-start">
                <FooterLink {...link} />
              </li>
            ))}
          </ul>
          <p className="text-small">
            © 2026 Вікторія Островська
            <span className="hidden md:inline"> · </span>
            <br className="md:hidden" />
            Стікери:{" "}
            <a
              href="https://nomotakitoga.straw.page"
              target="_blank"
              rel="noopener noreferrer"
              className={`underline decoration-1 underline-offset-2 hover:decoration-2 ${focusRing}`}
            >
              Tosha
              {newTabHint}
            </a>{" "}
            · nomotakitoga.straw.page
          </p>
        </div>
      </div>
    </footer>
  );
}
