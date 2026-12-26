"use client";

import Link from "next/link";
import { Fragment, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent, type PointerEvent } from "react";
import arrowIcon from "@/assets/icon-arrow-right.svg";
import pawIcon from "@/assets/icon-paw.svg";
import "@/components/Button/Arrow.css";
import { Button } from "@/components/Button/Button";
import { DeviceMockup, type DeviceScreen } from "@/components/DeviceFrame/DeviceFrame";
import { Icon } from "@/components/SocialLinks/SocialLinks";
import { uiText } from "@/lib/ui-text";
import { CarouselIcon } from "./CarouselPaws";
import { CoverScene, type Scene } from "./CoverScene";
import { pageContainer, pageGutters } from "./layout";
import { StarLayer } from "./StarLayer";
import "./WorkArcade.css";

export interface ArcadeCase {
  title: string;
  href: string;
  summary: string;
  /** Поле «Роль»: «UX/UI-дизайнерка». Порожнє — рядка немає. */
  role: string;
  /** Рік і не більше двох тегів: «2026 · Лендинг · UX-дослідження». */
  details: string[];
  /** Готовий мокап для обох тем. Без нього — `cover` у рамках пристроїв на підкладці `tint`. */
  scene?: Scene;
  cover: { desktop: DeviceScreen; phone?: DeviceScreen };
  /** Клас підкладки: `bg-tint-blue`. */
  tint: string;
}

const wideSizes = "(min-width: 1440px) 930px, (min-width: 1024px) 720px, calc(100vw - 64px)";
/** Кадр 16:9 у сцені 8:7 ширший за неї: видно лише середину. */
const sceneSizes = { wide: wideSizes, phone: "145vw" };

/** Зірочки (docs/layout.md, «Зірочки»): рядок заголовка, місце під рамкою, з `lg` — ще й бічні поля. */
const stars = [
  "right-1 top-3 size-1.5 text-decor-star-2 md:right-12 md:size-3",
  "hidden md:block right-40 top-9 size-1.5 text-decor-star-3",
  "left-1 -bottom-7 size-1.5 text-decor-star-3 md:left-10 md:-bottom-9 md:size-3 md:text-decor-star-4",
  "hidden lg:block -left-11 top-1/3 size-3 text-decor-star-3",
  "hidden lg:block -right-10 top-2/3 size-3.75 text-decor-star-2",
];

/** Скільки px протягнути сцену вбік, щоб перейти до сусіднього кейсу. */
const SWIPE = 48;
/** Зсув, після якого це вже не клік: дрібне тремтіння руки кейс відкриває, а перетягування – ні. */
const CLICK_SLOP = 6;

function ArcadeScene({ item, first }: { item: ArcadeCase; first: boolean }) {
  const { scene, cover, tint } = item;
  if (scene) return <CoverScene scene={scene} alt={cover.desktop.alt} sizes={sceneSizes} first={first} />;

  return (
    <div className={`flex size-full items-center justify-center ${tint}`}>
      <div className="w-3/5">
        <DeviceMockup
          {...cover}
          sizes={{ desktop: "(min-width: 1024px) 480px, 52vw", phone: "(min-width: 1024px) 130px, 18vw" }}
        />
      </div>
    </div>
  );
}

/**
 * «Мої роботи» — «Ігровий автомат»: рамка й сцена незмінні, вибір кейсу міняє екран. Опис — docs/work.md, «Список робіт».
 * Вкладки за WAI-ARIA: ряд кнопок і картка; сцену ще можна гортати свайпом чи мишкою. На краях далі не гортається.
 * Кожна вкладка – справжнє посилання на кейс: невибрана лише вибирає його, вибрана відкриває. Сцена теж відкриває вибраний.
 * З `lg` картка стоїть у списку одразу під своєю назвою, а весь стовпчик рівно такий заввишки, як сцена.
 */
export function WorkArcade({ cases }: { cases: ArcadeCase[] }) {
  const id = useId();
  const [active, setActive] = useState(0);
  const tabsRef = useRef<HTMLDivElement>(null);
  /** Звідки почали тягнути сцену; `null` — не тягнемо або цей рух уже перемкнув кейс. */
  const dragStart = useRef<number | null>(null);
  /** Де натиснули сцену й чи встигли її потягнути: після перетягування клік кейс не відкриває. */
  const pressX = useRef(0);
  const dragged = useRef(false);
  const last = cases.length - 1;

  function select(index: number) {
    if (index < 0 || index > last) return;
    setActive(index);
    const list = tabsRef.current;
    const tab = list?.children[index] as HTMLElement | undefined;
    if (!list || !tab) return;
    // Гортаємо лише ряд, а не сторінку: вибрана назва стає посередині, а довша за екран — від свого початку.
    // З `lg` ряду немає, і це нічого не робить.
    const margin = Math.max((list.clientWidth - tab.offsetWidth) / 2, 16);
    list.scrollTo({ left: tab.offsetLeft - margin });
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    // Вкладку натискають і пробілом, а посилання само реагує лише на Enter.
    if (event.key === " ") {
      event.preventDefault();
      if (!event.repeat) (event.target as HTMLElement).click();
      return;
    }
    // З `lg` назви стоять стовпчиком, вужче — рядком: там ↑ ↓ прокручують сторінку, як завжди.
    const vertical = window.matchMedia("(width >= 64rem)").matches;
    const next = {
      ArrowRight: active + 1,
      ArrowLeft: active - 1,
      ArrowDown: vertical ? active + 1 : undefined,
      ArrowUp: vertical ? active - 1 : undefined,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(next);
    (tabsRef.current?.children[next] as HTMLElement | undefined)?.focus({ preventScroll: true });
  }

  /** Невибрана назва лише вибирає кейс, вибрана – звичайне посилання. Ctrl/Cmd + клік відкриває нову вкладку браузера. */
  function onTabClick(event: MouseEvent, index: number) {
    if (index === active || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    select(index);
  }

  // Палець: `touch-action: pan-y` лишає браузеру вертикальну прокрутку, вона скасовує рух (`pointercancel`).
  function onPointerDown(event: PointerEvent<HTMLAnchorElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    pressX.current = event.clientX;
    dragged.current = false;
    dragStart.current = event.clientX;
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event: PointerEvent) {
    if (!event.isPrimary || dragStart.current === null) return;
    if (Math.abs(event.clientX - pressX.current) > CLICK_SLOP) dragged.current = true;
    const shift = event.clientX - dragStart.current;
    if (Math.abs(shift) < SWIPE) return;
    dragStart.current = null;
    select(active + (shift < 0 ? 1 : -1));
  }

  const endDrag = () => {
    dragStart.current = null;
  };

  return (
    <div className={pageGutters}>
      <div className={`${pageContainer} relative flex flex-col gap-4`}>
        <StarLayer items={stars} />
        <h1 data-enter="title" className="font-hand text-display font-bold">{uiText.work.title}</h1>

        {cases.length === 0 ? (
          <p data-enter="text" className="text-lead">{uiText.work.empty}</p>
        ) : (
          <div className="arcade grid items-start gap-4 lg:items-stretch rounded-card border border-cabinet-line bg-cabinet">
            <div className="scene-stage relative isolate overflow-hidden rounded-field select-none lg:order-1">
              {cases.map((item, index) => (
                <div
                  key={item.href}
                  data-active={index === active || undefined}
                  aria-hidden={index !== active}
                  className="arcade-scene absolute inset-0"
                >
                  <ArcadeScene item={item} first={index === 0} />
                </div>
              ))}
              {/* Для миші й пальця: клавіатура й скрінрідер мають ті самі посилання в назві й кнопці, а опис картинки лишається в alt. */}
              <Link
                href={cases[active].href}
                aria-hidden="true"
                tabIndex={-1}
                draggable={false}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={endDrag}
                onPointerCancel={endDrag}
                onClick={(event) => {
                  if (dragged.current) event.preventDefault();
                }}
                className="arcade-open absolute inset-0 z-2 touch-pan-y"
              />
            </div>

            <div data-enter="text" className="arcade-side flex min-w-0 flex-col gap-3 lg:grid lg:gap-0" style={{ "--active": active + 1 } as CSSProperties}>
              <div
                ref={tabsRef}
                role="tablist"
                aria-label={uiText.work.listLabel}
                onKeyDown={onKeyDown}
                className="arcade-tabs relative flex gap-2 overflow-x-auto overscroll-x-contain py-1 scrollbar-none"
              >
                {cases.map(({ title, href }, index) => {
                  const selected = index === active;
                  return (
                    <Link
                      key={href}
                      href={href}
                      draggable={false}
                      role="tab"
                      id={`${id}-tab-${index}`}
                      aria-selected={selected}
                      tabIndex={selected ? 0 : -1}
                      aria-describedby={selected ? `${id}-hint` : undefined}
                      onClick={(event) => onTabClick(event, index)}
                      style={{ "--row": index <= active ? index + 1 : index + 2 } as CSSProperties}
                      className={[
                        "arcade-tab flex shrink-0 items-start gap-2 rounded-field border px-4 py-3 text-left text-button whitespace-nowrap transition-fade",
                        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                        "lg:whitespace-normal lg:not-first:mt-3",
                        selected
                          ? "border-ink bg-surface theme-dark:bg-canvas lg:rounded-b-none lg:border-transparent lg:pt-4 lg:pb-2 lg:font-bold xl:text-lead"
                          : "border-cabinet-line hover:border-ink hover:bg-ink/5",
                      ].join(" ")}
                    >
                      {selected && (
                        <CarouselIcon href={pawIcon.src} viewBox="0 0 20 18" className="hidden h-4.5 w-5 shrink-0 text-accent lg:block xl:mt-1.5" />
                      )}
                      <span className="arcade-title min-w-0 wrap-break-word">{title}</span>
                    </Link>
                  );
                })}
              </div>

              <p id={`${id}-hint`} hidden>
                {uiText.work.openHint}
              </p>

              <div className="grid lg:contents">
                {cases.map(({ title, href, summary, role, details }, index) => (
                  <div
                    key={href}
                    role="tabpanel"
                    aria-labelledby={`${id}-tab-${index}`}
                    // Не `hidden`: Tailwind ставить йому `display: none !important`, а ховає картку WorkArcade.css.
                    data-inactive={index !== active || undefined}
                    className="arcade-panel col-start-1 row-start-1 lg:-mt-px"
                  >
                    <div className="flex h-full flex-col gap-3 rounded-field bg-surface px-4 pt-2 pb-4 theme-dark:bg-canvas md:px-6 md:pt-4 md:pb-6 lg:rounded-t-none lg:p-4 lg:pt-0">
                      {/* З `lg` назву вже видно в кнопці над карткою. */}
                      <h2 className="text-lead font-bold lg:sr-only">
                        {/* Без окремої зупинки Tab: поруч «Читати кейс» веде туди ж. */}
                        <Link href={href} tabIndex={-1} className="flex min-h-11 items-center gap-3">
                          <CarouselIcon href={pawIcon.src} viewBox="0 0 20 18" className="h-4.5 w-5 shrink-0 text-accent" />
                          <span className="arcade-title min-w-0 wrap-break-word">{title}</span>
                          <Icon src={arrowIcon.src} size={20} className="arrow-nudge" />
                        </Link>
                      </h2>
                      <p className="text-body text-pretty lg:text-small xl:text-body">{summary}</p>
                      <div className="text-small text-ink-muted">
                        {role && <p>{uiText.work.role(role)}</p>}
                        {details.length > 0 && (
                          <p>
                            {details.map((detail, detailIndex) => (
                              // Рядок переноситься лише між частинами: «UX-дослідження» на дефісі не рветься.
                              <Fragment key={detail}>
                                {detailIndex > 0 && " "}
                                <span className="whitespace-nowrap">
                                  {detail}
                                  {detailIndex < details.length - 1 && " ·"}
                                </span>
                              </Fragment>
                            ))}
                          </p>
                        )}
                      </div>
                      <Button href={href} className="mt-auto w-full">
                        <span>
                          {uiText.common.readCase}
                          <span className="sr-only">: {title}</span>
                        </span>
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
