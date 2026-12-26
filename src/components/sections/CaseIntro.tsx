"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import pauseIcon from "@/assets/icon-pause.svg";
import playIcon from "@/assets/icon-play.svg";
import { Button } from "@/components/Button/Button";
import { useIsDark, useIsDarkOnPage } from "@/components/Navigation/useTheme";
import { uiText } from "@/lib/ui-text";
import { CoverScene, type Scene } from "./CoverScene";
import "./CaseIntro.css";

export interface CaseIntroProps {
  /** Адреси mp4: `wide` — ноутбук (від 768 px), `phone` — телефон. */
  files: Record<"day" | "night", { wide: string; phone: string }>;
  /** Перший кадр: видно, поки відео завантажується. */
  start: Scene;
  /** Кадр з увімкненим екраном: видно, коли відео саме не стартує або не завантажилось. */
  still: Scene;
  /** Що видно на екрані: для скрінрідерів. */
  alt: string;
}

/** `idle` — ще не стартувало; `failed` — не завантажилось або браузер не дав стартувати. */
type Phase = "idle" | "playing" | "paused" | "ended" | "failed";

const narrowQuery = "(width < 48rem)";
const reducedQuery = "(prefers-reduced-motion: reduce)";
/** Стартує, коли видно щонайменше стільки. */
const VISIBLE = 0.4;
/** Скільки тримати попередню версію під новою: довше за перехід у CaseIntro.css. */
const OVERLAP = 400;

const imageSizes = {
  wide: "(min-width: 1440px) 1152px, 90vw",
  // До 640 px кадр обрізаний з боків, тож він ширший за своє місце.
  phone: "(min-width: 640px) 90vw, 135vw",
};

function subscribeNarrow(callback: () => void) {
  const query = window.matchMedia(narrowQuery);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

/** Економія трафіку: є лише в Chromium, на сторінці не міняється. */
const readSaveData = () =>
  (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
const noChanges = () => () => {};

/**
 * Відео на початку кейсу (docs/work.md, «Початок кейсу»). Спершу картинка, відео — після завантаження сторінки
 * й лише одне: за шириною і темою. Грає один раз, без звуку. Інша тема продовжує з того самого місця.
 */
export function CaseIntro({ files, start, still, alt }: CaseIntroProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [inView, setInView] = useState(false);
  /** Версія, яка вже на екрані, і версія, кадр якої готовий. */
  const [shown, setShown] = useState<string | null>(null);
  const [ready, setReady] = useState<string | null>(null);

  // Обрана тема відома одразу після кліку, на сторінці вона — за секунду («Пекмен»): за цей час нова версія вантажиться.
  const dark = useIsDark();
  const darkOnPage = useIsDarkOnPage();
  const narrow = useSyncExternalStore(
    subscribeNarrow,
    () => window.matchMedia(narrowQuery).matches,
    () => false,
  );
  const saveData = useSyncExternalStore(noChanges, readSaveData, () => false);

  const wanted = files[dark ? "night" : "day"][narrow ? "phone" : "wide"];
  const mounted = phase === "playing" || phase === "paused" || phase === "ended";
  const sources = mounted ? [...new Set([shown ?? wanted, wanted])] : [];
  const swapping = mounted && ready === wanted && dark === darkOnPage && shown !== wanted;

  const videos = () => [...(rootRef.current?.querySelectorAll("video") ?? [])];

  // Старт — після завантаження сторінки, коли відео видно; поза екраном — пауза.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduced = window.matchMedia(reducedQuery);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return setInView(false);
        if (entry.intersectionRatio < VISIBLE) return;
        setInView(true);
        if (!reduced.matches && !readSaveData()) setPhase((phase) => (phase === "idle" ? "playing" : phase));
      },
      { threshold: [0, VISIBLE] },
    );
    const observe = () => observer.observe(root);
    if (document.readyState === "complete") observe();
    else window.addEventListener("load", observe, { once: true });

    const onReduced = () => {
      if (reduced.matches) setPhase((phase) => (phase === "playing" ? "paused" : phase));
    };
    reduced.addEventListener("change", onReduced);
    return () => {
      observer.disconnect();
      window.removeEventListener("load", observe);
      reduced.removeEventListener("change", onReduced);
    };
  }, []);

  useEffect(() => {
    for (const video of videos()) {
      if (phase !== "playing" || !inView) video.pause();
      else {
        video.play().catch((error: DOMException) => {
          // Браузер заборонив автозапуск (напр. режим енергозбереження): кадр і кнопка.
          if (error.name === "NotAllowedError") setPhase("failed");
        });
      }
    }
  }, [phase, inView, wanted]);

  useEffect(() => {
    if (!swapping) return;
    const timer = setTimeout(() => setShown(wanted), OVERLAP);
    return () => clearTimeout(timer);
  }, [swapping, wanted]);

  /** Нова версія починає з того місця, де зараз попередня. */
  function matchTime(video: HTMLVideoElement) {
    const lead = videos().find((other) => other !== video);
    if (lead?.currentTime) video.currentTime = Math.min(lead.currentTime, video.duration);
  }

  function markReady(video: HTMLVideoElement, src: string) {
    if (!video.seeking && video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) setReady(src);
  }

  function onClick() {
    if (phase === "playing") return setPhase("paused");
    if (phase === "ended") for (const video of videos()) video.currentTime = 0;
    setInView(true);
    setPhase("playing");
  }

  const label = {
    idle: uiText.video.playVideo,
    failed: uiText.video.playVideo,
    playing: uiText.video.pause,
    paused: uiText.video.play,
    ended: uiText.video.replay,
  }[phase];

  return (
    <div
      ref={rootRef}
      role="group"
      aria-label={uiText.video.introLabel}
      className="scene-stage relative isolate overflow-hidden rounded-field"
    >
      <CoverScene
        scene={saveData || phase === "failed" ? still : start}
        still={still}
        alt={alt}
        sizes={imageSizes}
        phoneBelow="48rem"
        first
      />
      {sources.map((src) => (
        <video
          key={src}
          src={src}
          muted
          playsInline
          // До першого показу файл вантажить лише play(): браузер заборонив автозапуск — нічого не завантажено.
          preload={shown ? "auto" : "none"}
          width={1280}
          height={720}
          // Опис дає картинка під відео.
          aria-hidden="true"
          data-visible={src === shown || (src === wanted && swapping) || undefined}
          onLoadStart={() => setReady((ready) => (ready === src ? null : ready))}
          onLoadedMetadata={(event) => matchTime(event.currentTarget)}
          onLoadedData={(event) => markReady(event.currentTarget, src)}
          onSeeked={(event) => markReady(event.currentTarget, src)}
          onEnded={() => setPhase((phase) => (phase === "playing" ? "ended" : phase))}
          onError={() => setPhase("failed")}
          className="intro-video absolute inset-0 size-full object-cover"
        />
      ))}
      {/* Кнопка лежить на відео, тож однакова в обох темах; підкладка — щоб при наведенні не просвічувало відео. */}
      <div data-theme="light" data-keep-clear="" className="intro-control absolute right-3 bottom-3 rounded-control bg-canvas">
        <Button variant="secondary" onClick={onClick}>
          <svg viewBox="0 0 20 20" aria-hidden="true" className="size-5">
            <use href={`${phase === "playing" ? pauseIcon.src : playIcon.src}#icon`} />
          </svg>
          {label}
        </Button>
      </div>
    </div>
  );
}
