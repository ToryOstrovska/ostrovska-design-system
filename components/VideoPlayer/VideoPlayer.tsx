"use client";

import { useEffect, useRef, useState } from "react";
import pauseIcon from "@/assets/icon-pause.svg";
import playIcon from "@/assets/icon-play.svg";
import { Button } from "@/components/Button/Button";
import { PhonePicture } from "@/components/PhonePicture/PhonePicture";
import { useText } from "@/i18n/client";
import { parseVideoUrl, type VideoEmbed } from "@/lib/video-embed";
import { VideoInfo } from "./VideoInfo";

export interface VideoPlayerProps {
  /** Файл mp4 на цьому ж сайті. Якщо є і файл, і посилання, показуємо файл. */
  file?: string | null;
  /** Посилання Vimeo або Loom. */
  url?: string | null;
  poster: string;
  /** Заставка до 768 px: ближчий кадр тих самих пропорцій. */
  phonePoster?: string | null;
  /** Кнопка Vimeo / Loom каже «Дивитися демо», а не «Дивитися відео»: кейси автоматизації. */
  demo?: boolean;
  /** Що видно у відео: для скрінрідерів. */
  alt: string;
  /** Розмір заставки: задає пропорцію блока. */
  width: number;
  height: number;
  /** `sizes` для `next/image`. */
  sizes: string;
}

const Icon = ({ href }: { href: string }) => (
  <svg viewBox="0 0 20 20" aria-hidden="true" className="size-5">
    <use href={`${href}#icon`} />
  </svg>
);

const reducedMotion = "(prefers-reduced-motion: reduce)";

type PlayerProps = Pick<VideoPlayerProps, "poster" | "phonePoster" | "alt" | "sizes">;

/** Заставка: next/image, а не атрибут poster, — стискається і вантажиться, лише коли до неї догортали. */
const Poster = ({ poster, phonePoster, alt, sizes }: PlayerProps) => (
  <PhonePicture src={poster} phone={phonePoster ? { src: phonePoster, sizes } : undefined} alt={alt} fill sizes={sizes} className="object-cover" />
);

/** Свій файл: без звуку, по колу. Грає, поки видно на екрані; із prefers-reduced-motion — лише після кнопки. */
function FileVideo({ file, alt, ...poster }: PlayerProps & { file: string }) {
  const text = useText("work").video;
  const videoRef = useRef<HTMLVideoElement>(null);
  const pausedByUser = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const query = window.matchMedia(reducedMotion);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) video.pause();
        // catch: браузер може заборонити автозапуск (режим економії) — лишається кнопка.
        else if (!pausedByUser.current && !query.matches) video.play().catch(() => {});
      },
      { threshold: 0.5 },
    );
    observer.observe(video);

    const onPreference = () => query.matches && video.pause();
    query.addEventListener("change", onPreference);
    return () => {
      observer.disconnect();
      query.removeEventListener("change", onPreference);
    };
  }, []);

  function toggle() {
    const video = videoRef.current;
    if (!video) return;
    pausedByUser.current = !video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  }

  return (
    <>
      <p className="sr-only">{text.description(alt)}</p>
      <video
        ref={videoRef}
        src={file}
        muted
        loop
        playsInline
        preload="none"
        onPlaying={() => {
          setStarted(true);
          setPlaying(true);
        }}
        onPause={() => setPlaying(false)}
        className="absolute inset-0 size-full object-cover"
      />
      {!started && <Poster {...poster} alt="" />}
      <div data-keep-clear="" className="absolute right-3 bottom-3">
        <Button variant="secondary" onClick={toggle}>
          <Icon href={playing ? pauseIcon.src : playIcon.src} />
          {playing ? text.pause : text.play}
        </Button>
      </div>
    </>
  );
}

/** Vimeo або Loom: до натискання — лише заставка з нашого сервера, жодного запиту до сервісу (GDPR). */
function EmbedVideo({ embed, demo, alt, ...poster }: PlayerProps & { embed: VideoEmbed; demo?: boolean }) {
  const text = useText("work").video;
  const [open, setOpen] = useState(false);
  const frameRef = useRef<HTMLIFrameElement>(null);

  // Кнопка зникла: фокус переходить на плеєр, а не губиться.
  useEffect(() => {
    if (open) frameRef.current?.focus();
  }, [open]);

  if (open) {
    return (
      <iframe
        ref={frameRef}
        src={embed.src}
        title={alt}
        allow="autoplay; fullscreen; picture-in-picture"
        allowFullScreen
        className="absolute inset-0 size-full"
      />
    );
  }

  return (
    <>
      <Poster {...poster} alt={alt} />
      <div className="absolute inset-0 flex items-center justify-center">
        <Button variant="secondary" onClick={() => setOpen(true)}>
          <Icon href={playIcon.src} />
          {demo ? text.watchDemo : text.watch}
        </Button>
      </div>
    </>
  );
}

/** Відео в кейсі: свій mp4 або Vimeo / Loom після натискання. Без файлу й посилання — лише заставка. */
export function VideoPlayer({ file, url, demo, width, height, ...player }: VideoPlayerProps) {
  const embed = file ? null : parseVideoUrl(url);

  return (
    <>
      <div
        // Кнопка лежить на відео, тож однакова в обох темах.
        data-theme="light"
        // Біле тло — лише під Vimeo / Loom: за дробової висоти воно визирало б світлою смужкою під своїм відео.
        className={`relative overflow-hidden rounded-field ${file ? "" : "bg-surface"}`}
        style={{ aspectRatio: `${width} / ${height}` }}
      >
        {file ? (
          <FileVideo file={file} {...player} />
        ) : embed ? (
          <EmbedVideo embed={embed} demo={demo} {...player} />
        ) : (
          <Poster {...player} />
        )}
      </div>
      {embed && <VideoInfo service={embed.service} />}
    </>
  );
}
