"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState, useSyncExternalStore, type AnimationEvent, type CSSProperties, type KeyboardEvent, type MouseEvent, type PointerEvent } from "react";
import recordsPhoto from "@/src/assets/gallery-1-plativky.jpg";
import vyshyvankyPhoto from "@/src/assets/gallery-2-vyshyvanky.jpg";
import lokiPhoto from "@/src/assets/gallery-3-loki-sad.jpg";
import cheesecakePhoto from "@/src/assets/gallery-4-chizkeik-horishky.jpg";
import animePhoto from "@/src/assets/gallery-5-anime-polytsia.jpg";
import fantasyBooksPhoto from "@/src/assets/gallery-6-fentezi-knyhy.jpg";
import harryPotterPhoto from "@/src/assets/gallery-7-harry-potter.jpg";
import elfPhoto from "@/src/assets/gallery-8-elf.jpg";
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

/** Скільки px провести вбік, щоб змінилося фото: як у «Мій шлях». */
const SWIPE = 48;

/** `deck` – стосик лицем догори (до 1024), `grid` – звичайна сітка (з 1024). */
type Mode = "deck" | "grid";
/** Ті самі умови, що в AboutGallery.css. */
const DECK = "(scripting: enabled) and (width < 64rem)";

function subscribeMode(onChange: () => void) {
  const query = window.matchMedia(DECK);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}
const readMode = (): Mode => (window.matchMedia(DECK).matches ? "deck" : "grid");

/** Фото, яке зараз рухається: `leave` – зверху під низ, `arrive` – зі стосика наверх (`from` – фото, яке воно накриє). */
interface Move {
  kind: "leave" | "arrive";
  photo: number;
  from: number;
}

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Затиснутий Enter не гортає стосик без упину. */
const ignoreRepeat = (event: KeyboardEvent) => {
  if (event.repeat && (event.key === "Enter" || event.key === " ")) event.preventDefault();
};

/**
 * Галерея секції «Поза роботою»: 8 фото-поляроїдів із підписом від руки.
 * До 1024 – стосик лицем догори: клік чи свайп вліво – наступне фото, свайп вправо – попереднє, лапки й стрілки.
 * З 1024 – 4 в ряд, клік відкриває фото на весь екран (GalleryViewer).
 * Розкладка й рух – AboutGallery.css; без JavaScript і для друку всі фото стоять сіткою.
 * Рамка світла й у темній темі (`data-theme="light"`), як у `PolaroidCard`; контур фокусу – з теми сторінки.
 */
export function AboutGallery() {
  const listId = useId();
  /** `null` – сервер і перший рендер: розкладку вже дає CSS, а дії зʼявляються разом із JavaScript. */
  const mode = useSyncExternalStore(subscribeMode, readMode, () => null);
  const [top, setTop] = useState(0);
  const [move, setMove] = useState<Move | null>(null);
  /** Стосик уже гортали: вантажимо й решту фото, бо лапка веде до будь-якого. */
  const [touched, setTouched] = useState(false);
  const [message, setMessage] = useState("");
  const [viewing, setViewing] = useState<number | null>(null);
  const photoButtons = useRef<(HTMLButtonElement | null)[]>([]);
  /** Де почали вести пальцем чи мишею; `null` – не ведемо або цей рух уже змінив фото. */
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);

  // Змінилася ширина або сторінку сховали (Next її не видаляє): рух закінчено, інакше він зіграв би вдруге.
  useEffect(() => () => setMove(null), [mode]);

  function show(next: number, kind: Move["kind"]) {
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
    swipeStart.current = event.isPrimary && event.button === 0 ? { x: event.clientX, y: event.clientY } : null;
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

  return (
    <div data-reveal="photo">
      <div className="photo-gallery isolate">
        <button
          type="button"
          aria-label="Наступне фото"
          aria-controls={listId}
          onKeyDown={ignoreRepeat}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endSwipe}
          onPointerCancel={endSwipe}
          onClick={onClick}
          className={`photo-button z-30 cursor-pointer touch-pan-y touch-pinch-zoom select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${tilts[top]}`}
        />

        <ul id={listId} role="list" aria-label="Фото поза роботою" className="photo-list grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-4 xl:gap-6">
          {photos.map(({ src, alt }, i) => {
            const { place, z } = deckPlace(i);
            return (
              <li
                key={alt}
                data-deck={place}
                data-move={move?.photo === i ? move.kind : undefined}
                onAnimationEnd={onAnimationEnd}
                inert={mode === "deck" && i !== top}
                style={{ "--deck-z": z } as CSSProperties}
                className={`photo-card group relative mx-auto w-full max-w-80 ${tilts[i]}`}
              >
                <div
                  data-theme="light"
                  aria-hidden={mode === "grid" || undefined}
                  className="photo-face flex size-full flex-col gap-3 border border-line bg-surface p-4 shadow-md transition-fade group-hover:border-ink-muted lg:p-3 xl:p-4"
                >
                  <div className="relative aspect-gallery w-full overflow-hidden bg-canvas">
                    <Image
                      src={src}
                      alt=""
                      fill
                      // Ширина картки мінус рамка: 272 (1440), чверть контенту (1024), 286 (768), 270 (375).
                      sizes="(min-width: 1440px) 272px, (min-width: 1024px) calc(25vw - 80px), (min-width: 768px) 286px, 270px"
                      placeholder="blur"
                      className="photo-image object-cover"
                    />
                  </div>
                  {/* Місце на два рядки, щоб усі рамки були однакові. На 1024 картка вузька: дрібніше, зате теж у два рядки. */}
                  <p className="photo-caption min-h-14 font-hand text-hand text-ink lg:min-h-12 lg:text-body lg:font-bold xl:min-h-14 xl:text-hand">
                    <span className="sr-only">{position(i)}: </span>
                    {alt}
                  </p>
                </div>
                {mode === "grid" && (
                  <button
                    type="button"
                    ref={(node) => {
                      photoButtons.current[i] = node;
                    }}
                    aria-label={`Відкрити фото на весь екран: ${alt}`}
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
      </div>

      <p className="sr-only" aria-live="polite">
        {message}
      </p>

      <GalleryViewer
        photos={photos}
        index={viewing}
        onIndexChange={setViewing}
        onClose={(last) => {
          setViewing(null);
          // Після того, як браузер сам поверне фокус на фото, з якого відкрили перегляд: ми ведемо на те, яке дивилися останнім.
          requestAnimationFrame(() => photoButtons.current[last]?.focus());
        }}
      />
    </div>
  );
}
