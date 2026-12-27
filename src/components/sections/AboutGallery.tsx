"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type AnimationEvent,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  type TransitionEvent,
} from "react";
import recordsPhoto from "@/src/assets/gallery-1-plativky.jpg";
import vyshyvankyPhoto from "@/src/assets/gallery-2-vyshyvanky.jpg";
import lokiPhoto from "@/src/assets/gallery-3-loki-sad.jpg";
import cheesecakePhoto from "@/src/assets/gallery-4-chizkeik-horishky.jpg";
import animePhoto from "@/src/assets/gallery-5-anime-polytsia.jpg";
import fantasyBooksPhoto from "@/src/assets/gallery-6-fentezi-knyhy.jpg";
import harryPotterPhoto from "@/src/assets/gallery-7-harry-potter.jpg";
import elfPhoto from "@/src/assets/gallery-8-elf.jpg";
import foxPixel from "@/assets/fox-pixel.svg";
import { Button } from "@/components/Button/Button";
import "./AboutGallery.css";
import { CarouselControls } from "./CarouselPaws";
import { GalleryViewer } from "./GalleryViewer";

/** Підписи — дослівно з docs/about.md, розділ about-outside. */
const photos = [
  { src: recordsPhoto, alt: "Моя колекція вінілу" },
  { src: vyshyvankyPhoto, alt: "Ми з чоловіком у вишиванках" },
  { src: lokiPhoto, alt: "Наш кіт Локі в саду" },
  { src: cheesecakePhoto, alt: "Чізкейк з горішками – спекла сама" },
  { src: animePhoto, alt: "Моя невелика колекція фігурок" },
  { src: fantasyBooksPhoto, alt: "Моя книжкова полиця: фентезі й не тільки" },
  { src: harryPotterPhoto, alt: "Полиця з «Гаррі Поттером» українською й німецькою" },
  { src: elfPhoto, alt: "Я в образі ельфійки" },
];
const count = photos.length;

/** Нахил поляроїдів. Три підряд (по колу) завжди різні: зі стосика видно краї двох нижніх. */
const tilts = ["-rotate-3", "rotate-2", "-rotate-1", "rotate-4", "rotate-1", "-rotate-3", "rotate-3", "-rotate-1"];

const position = (index: number) => `Фото ${index + 1} з ${count}`;
const stops = photos.map(({ alt }, i) => ({ left: 0, label: `${position(i)}: ${alt}` }));

/** Скільки місць праворуч від стосика (з 1024). П'яте фото лягає на перше, шосте – на друге й далі так само. */
const PLACES = 4;
const places = Array.from({ length: PLACES }, (_, i) => i);

/** Візерунок сорочки: лисички 36 px (піксель – рівно 2 px) у шаховому порядку. Зайве обрізає край. */
const FOX = { size: 36, stepX: 64, stepY: 44 };
const foxes = Array.from({ length: 9 }, (_, row) =>
  Array.from({ length: 4 }, (_, column) => ({
    x: 12 + column * FOX.stepX - (row % 2) * (FOX.stepX / 2),
    y: 8 + row * FOX.stepY,
  })),
).flat();

/** Скільки після останнього фото не реагує «Зібрати знову»: зайвий клік по стосику не має все скинути. */
const SETTLE = 500;

/** Скільки px провести вбік, щоб змінилося фото: як у «Мій шлях». */
const SWIPE = 48;

/** `deck` – стосик лицем догори (до 1024), `table` – сорочкою догори (з 1024), `grid` – сітка, якщо браузер не знає `scripting`. */
type Mode = "deck" | "table" | "grid";
/** Ті самі умови, що в AboutGallery.css. */
const DECK = "(scripting: enabled) and (width < 64rem)";
const TABLE = "(scripting: enabled) and (width >= 64rem)";

const readMode = (): Mode => (window.matchMedia(TABLE).matches ? "table" : window.matchMedia(DECK).matches ? "deck" : "grid");

/** Фото, яке зараз рухається: `leave` – зверху під низ, `arrive` – зі стосика наверх (`from` – фото, яке воно накриє), `open` – перевертається на своє місце. */
interface Move {
  kind: "leave" | "arrive" | "open";
  photo: number;
  from: number;
}

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Затиснутий Enter не гортає стосик без упину. */
const ignoreRepeat = (event: KeyboardEvent) => {
  if (event.repeat && (event.key === "Enter" || event.key === " ")) event.preventDefault();
};

/** Сорочка поляроїда: темне поле з піксельними лисичками. */
function PhotoBack() {
  return (
    <div aria-hidden="true" className="photo-face photo-back border border-line bg-surface p-3 shadow-md xl:p-4">
      <div className="size-full overflow-hidden bg-ink">
        <svg shapeRendering="crispEdges" className="size-full">
          {foxes.map(({ x, y }) => (
            <use key={`${x}-${y}`} href={`${foxPixel.src}#fox`} transform={`translate(${x} ${y}) scale(${FOX.size / 18})`} />
          ))}
        </svg>
      </div>
    </div>
  );
}

export interface AboutGalleryProps {
  /** Скільки фото вже відкрито з 1024 (для історій Storybook). */
  defaultOpened?: number;
}

/**
 * Галерея секції «Поза роботою»: 8 фото-поляроїдів із підписом від руки.
 * До 1024 – стосик лицем догори: клік чи свайп вліво – наступне фото, свайп вправо – попереднє, лапки й стрілки.
 * З 1024 – стосик сорочкою догори: клік перевертає верхнє фото на одне з чотирьох місць праворуч, клік по відкритому
 * фото показує його на весь екран (GalleryViewer). Обидва стосики – ті самі картки: ширина міняє лише вигляд.
 * Розкладка й рух – AboutGallery.css; без JavaScript і для друку всі фото стоять сіткою.
 * Рамка світла й у темній темі (`data-theme="light"`), як у `PolaroidCard`; контур фокусу – з теми сторінки.
 */
export function AboutGallery({ defaultOpened = 0 }: AboutGalleryProps) {
  const listId = useId();
  const countId = useId();
  const gallery = useRef<HTMLDivElement>(null);
  /** Чи стояв фокус у стосику, коли змінилася ширина: кнопка з фокусом могла зникнути. */
  const hadFocus = useRef(false);
  const subscribeMode = useCallback((onChange: () => void) => {
    const query = window.matchMedia(TABLE);
    const change = () => {
      hadFocus.current = gallery.current?.contains(document.activeElement) ?? false;
      onChange();
    };
    query.addEventListener("change", change);
    return () => query.removeEventListener("change", change);
  }, []);
  /** `null` – сервер і перший рендер: розкладку вже дає CSS, а дії зʼявляються разом із JavaScript. */
  const mode = useSyncExternalStore(subscribeMode, readMode, () => null);
  const [top, setTop] = useState(0);
  const [move, setMove] = useState<Move | null>(null);
  /** Стосик уже гортали: вантажимо й решту фото, бо лапка веде до будь-якого. */
  const [touched, setTouched] = useState(false);
  /** Скільки фото відкрито з 1024. */
  const [opened, setOpened] = useState(defaultOpened);
  const [hint, setHint] = useState(defaultOpened === 0);
  const [message, setMessage] = useState("");
  const [viewing, setViewing] = useState<number | null>(null);
  const photoButtons = useRef<(HTMLButtonElement | null)[]>([]);
  const mainButton = useRef<HTMLButtonElement>(null);
  const gather = useRef<HTMLDivElement>(null);
  /** Кнопка, на якій стояв фокус, зникає: куди його перенести після рендеру. */
  const focusNext = useRef<"stack" | "gather" | null>(null);
  const openedAt = useRef(0);
  /** Де почали вести пальцем чи мишею; `null` – не ведемо або цей рух уже змінив фото. */
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);

  // Змінилася ширина або сторінку сховали (Next її не видаляє): рух закінчено, інакше він зіграв би вдруге.
  useEffect(() => {
    if (hadFocus.current) {
      hadFocus.current = false;
      const stack = mainButton.current;
      const target = stack?.getClientRects().length ? stack : gather.current?.querySelector("button");
      target?.focus({ preventScroll: true });
    }
    return () => setMove(null);
  }, [mode]);

  useEffect(() => {
    const target = focusNext.current === "gather" ? gather.current?.querySelector("button") : focusNext.current && mainButton.current;
    focusNext.current = null;
    if (target) target.focus({ preventScroll: true });
  }, [opened]);

  function openNext() {
    if (opened === count) return;
    setHint(false);
    setOpened(opened + 1);
    setMove(reducedMotion() ? null : { kind: "open", photo: opened, from: opened });
    setMessage(stops[opened].label);
    openedAt.current = performance.now();
    if (opened + 1 === count) focusNext.current = "gather";
  }

  function gatherAll() {
    if (performance.now() - openedAt.current < SETTLE) return;
    setOpened(0);
    setMove(null);
    setMessage(`Фото зібрано. Відкрито 0 з ${count}`);
    focusNext.current = "stack";
  }

  function show(next: number, kind: "leave" | "arrive") {
    if (next === top) return;
    setTouched(true);
    setTop(next);
    // Новий рух одразу завершує попередній: рухається завжди одне фото.
    setMove(reducedMotion() ? null : { kind, photo: kind === "leave" ? top : next, from: top });
    setMessage(stops[next].label);
  }
  const showNext = () => show((top + 1) % count, "leave");
  const showPrevious = () => show((top - 1 + count) % count, "arrive");
  const goTo = (next: number) => (next === (top + 1) % count ? showNext() : show(next, "arrive"));

  // `touch-pan-y` лишає браузеру вертикальне гортання сторінки: воно скасовує рух (`pointercancel`).
  function onPointerDown(event: PointerEvent) {
    swiped.current = false;
    // Другий палець – це масштаб, а не свайп.
    swipeStart.current = mode === "deck" && event.isPrimary && event.button === 0 ? { x: event.clientX, y: event.clientY } : null;
  }

  function onPointerMove(event: PointerEvent) {
    const start = swipeStart.current;
    if (!start || !event.isPrimary) return;
    const x = event.clientX - start.x;
    if (Math.abs(x) < SWIPE || Math.abs(x) < Math.abs(event.clientY - start.y)) return;
    swipeStart.current = null;
    swiped.current = true;
    if (x < 0) showNext();
    else showPrevious();
  }

  const endSwipe = () => {
    swipeStart.current = null;
  };

  function onClick(event: MouseEvent) {
    if (mode === "table") return openNext();
    // Після свайпу мишею браузер надсилає ще й клік. detail 0 – клавіатура.
    if (swiped.current && event.detail > 0) return;
    showNext();
  }

  function onAnimationEnd(event: AnimationEvent) {
    if (event.target === event.currentTarget && event.animationName === `photo-${move?.kind}`) setMove(null);
  }

  /** Місце фото у стосику: 0 – верхнє, 1 і 2 – видно краї, решта схована. */
  function deckPlace(i: number) {
    const slot = (i - top + count) % count;
    // Фото, яке накриває нове, лежить на місці, доки те не ляже зверху.
    if (move?.kind === "arrive" && i === move.from) return { place: "held", z: count + 1 };
    const near = touched || slot === 3 || slot === count - 1;
    return { place: slot < 3 ? String(slot) : near ? "near" : "far", z: count - slot };
  }

  function onTransitionEnd(event: TransitionEvent) {
    if (event.target === event.currentTarget && event.propertyName === "translate" && move?.kind === "open") setMove(null);
  }

  /** Фото, поверх якого на тому самому місці вже лежить пізніше. */
  const isCovered = (i: number) => i + PLACES < opened;
  const isLanding = (i: number) => move?.kind === "open" && move.photo === i;
  const isTable = mode === "table";

  return (
    <div data-reveal="photo">
      <div ref={gallery} className="photo-gallery isolate" data-done={opened === count || undefined}>
        <button
          type="button"
          ref={mainButton}
          aria-label={isTable ? "Відкрити наступне фото" : "Наступне фото"}
          aria-describedby={isTable ? countId : undefined}
          aria-controls={listId}
          onKeyDown={ignoreRepeat}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endSwipe}
          onPointerCancel={endSwipe}
          onClick={onClick}
          className={`photo-button z-30 cursor-pointer touch-pan-y touch-pinch-zoom select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${isTable ? (tilts[opened] ?? "") : tilts[top]}`}
        />

        {/* Кнопка стоїть на місці стосика, коли він порожній. */}
        <div ref={gather} className="photo-gather">
          <Button variant="secondary" onKeyDown={ignoreRepeat} onClick={gatherAll}>
            Зібрати знову
          </Button>
        </div>

        {places.map((place) => (
          <div
            key={place}
            aria-hidden="true"
            data-filled={(place < opened && !isLanding(place)) || undefined}
            style={{ "--place": place } as CSSProperties}
            className="photo-place border border-dashed border-ink-muted"
          />
        ))}
        {hint && (
          <p aria-hidden="true" className="photo-hint p-3 text-center font-hand text-hand text-ink-muted">
            натисніть на стосик
          </p>
        )}

        <ul id={listId} role="list" aria-label="Фото поза роботою" className="photo-list grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-4 xl:gap-6">
          {photos.map(({ src, alt }, i) => {
            const { place, z } = deckPlace(i);
            const open = i < opened;
            const covered = isCovered(i) && !isLanding(i + PLACES);
            const viewable = mode === "grid" || (isTable && open && !isCovered(i));
            return (
              <li
                key={alt}
                data-deck={place}
                data-table={open ? (covered ? "covered" : "open") : i < opened + 3 ? "closed" : "deep"}
                data-waiting={i > opened + 1 || undefined}
                data-move={move?.photo === i ? move.kind : undefined}
                onAnimationEnd={onAnimationEnd}
                onTransitionEnd={onTransitionEnd}
                inert={isTable ? !open || isCovered(i) : mode === "deck" && i !== top}
                style={{ "--deck-z": z, "--table-z": open ? count + i : count - i, "--place": i % PLACES } as CSSProperties}
                className={`photo-card group relative mx-auto w-full max-w-80 ${tilts[i]}`}
              >
                <div data-theme="light" aria-hidden={viewable || undefined} className="photo-flip size-full">
                  <div
                    className="photo-face flex size-full flex-col gap-3 border border-line bg-surface p-4 shadow-md transition-fade group-hover:border-ink-muted lg:p-3 xl:p-4"
                  >
                    <div className="relative aspect-gallery w-full overflow-hidden bg-canvas">
                      <Image
                        src={src}
                        alt=""
                        fill
                        // Ширина картки мінус рамка: 206 (1440), п'ята частина контенту (1024), 286 (768), 270 (375).
                        sizes="(min-width: 1440px) 206px, (min-width: 1024px) calc(20vw - 68px), (min-width: 768px) 286px, 270px"
                        placeholder="blur"
                        className="photo-image object-cover"
                      />
                    </div>
                    {/* Місце на два рядки, щоб усі рамки були однакові. З 1024 картка вузька: підпис дрібніший, місце задає AboutGallery.css. */}
                    <p className="photo-caption min-h-14 font-hand text-hand text-ink lg:text-body lg:leading-5 lg:font-bold xl:text-lead xl:leading-6 xl:font-bold">
                      <span className="sr-only">{position(i)}: </span>
                      {alt}
                    </p>
                  </div>
                  {/* Лише ті, які зараз видно: верхня, краї двох під нею і та, що перевертається. */}
                  {i >= opened - 1 && i < opened + 3 && <PhotoBack />}
                </div>
                {viewable && (
                  <button
                    type="button"
                    ref={(node) => {
                      photoButtons.current[i] = node;
                    }}
                    aria-label={`${stops[i].label} – відкрити на весь екран`}
                    aria-haspopup="dialog"
                    onClick={() => setViewing(i)}
                    className="absolute inset-0 cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                  />
                )}
              </li>
            );
          })}
        </ul>

        <CarouselControls
          listId={listId}
          stops={stops}
          active={top}
          goTo={goTo}
          prevLabel="Попереднє фото"
          nextLabel="Наступне фото"
          groupLabel="Гортання фото"
          loop
          className="photo-controls"
        />

        <p id={countId} className="photo-count text-center text-small text-ink-muted">
          Відкрито {opened} з {count}
        </p>
      </div>

      <p className="sr-only" aria-live="polite">
        {message}
      </p>

      <GalleryViewer
        // Закритих фото перегляд не показує.
        photos={isTable ? photos.slice(0, opened) : photos}
        total={count}
        index={viewing}
        onIndexChange={setViewing}
        onClose={(last) => {
          setViewing(null);
          // Після того, як браузер сам поверне фокус на фото, з якого відкрили перегляд: ми ведемо на те, яке дивилися останнім.
          // Накрите фото кнопки не має: фокус іде на те, що лежить зверху.
          requestAnimationFrame(() => {
            const button = photoButtons.current.findLast((node, i) => node && (i - last) % PLACES === 0) ?? mainButton.current;
            button?.focus();
          });
        }}
      />
    </div>
  );
}
