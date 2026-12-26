"use client";

import { getImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";
import "./CoverScene.css";

/** Кадр однієї теми: 16:9 і, якщо є, кадр телефона для вузького екрана. */
export interface SceneImage {
  wide: string;
  phone?: string;
}

/** Мокап для обох тем. */
export interface Scene {
  day: SceneImage;
  night: SceneImage;
}

interface SceneOptions {
  /** `sizes` для кадру 16:9 і для кадру телефона. */
  sizes: { wide: string; phone?: string };
  /** До якої ширини показувати кадр телефона: `40rem` або `48rem`. */
  phoneBelow?: "40rem" | "48rem";
}

/** Кадри, які замінюють звичайні, коли рух вимкнено або немає JavaScript (відео тоді не стартує). */
const noMotion = ["(prefers-reduced-motion: reduce)", "(scripting: none)"];

/** Одна тема. `picture` завантажує лише кадр для поточної ширини. */
function ScenePicture({
  image,
  still,
  alt,
  sizes,
  phoneBelow = "40rem",
  eager,
  first,
  className = "",
}: SceneOptions & { image: SceneImage; still?: SceneImage; alt: string; eager: boolean; first?: boolean; className?: string }) {
  const wide = (src: string) => getImageProps({ src, alt, width: 1920, height: 1080, sizes: sizes.wide }).props;
  const phone = (src: string) => getImageProps({ src, alt, width: 1280, height: 720, sizes: sizes.phone ?? "100vw" }).props;
  const narrow = `(width < ${phoneBelow})`;
  // У превʼю чернетки картинки без оптимізації, тож `srcSet` немає: беремо `src`.
  const source = (media: string, { srcSet, src, sizes }: ReturnType<typeof wide>) => (
    <source key={media} media={media} srcSet={srcSet ?? src} sizes={srcSet ? sizes : undefined} />
  );
  const { props } = getImageProps({
    src: image.wide,
    alt,
    width: 1920,
    height: 1080,
    sizes: sizes.wide,
    loading: eager || first ? "eager" : "lazy",
    fetchPriority: first ? "high" : undefined,
  });

  return (
    <picture className={className}>
      {still?.phone && source(noMotion.map((query) => `${narrow} and ${query}`).join(", "), phone(still.phone))}
      {still && source(noMotion.join(", "), wide(still.wide))}
      {image.phone && source(narrow, phone(image.phone))}
      {/* getImageProps: ті самі адреси й розміри, що в next/image. */}
      {/* eslint-disable-next-line jsx-a11y/alt-text */}
      <img {...props} draggable={false} className="absolute inset-0 size-full object-cover" />
    </picture>
  );
}

export interface CoverSceneProps extends SceneOptions {
  scene: Scene;
  /** Кадри замість `scene` для «зменшити рух» і браузера без JavaScript. */
  still?: Scene;
  alt: string;
  /** Головна картинка першого екрана: завантажити раніше за решту. */
  first?: boolean;
}

/**
 * Мокап-сцена за темою сайту: заповнює батька (`relative`). Тему міняє CSS, тож обидві версії плавно
 * переходять одна в одну разом зі сторінкою (кросфейд «Пекмена»), без власної анімації.
 * Друга тема (`display: none` + lazy) завантажується згодом, коли сцена вже поруч: перемикач не покаже порожнє місце.
 * З `first` обидві теми завантажуються одразу: lazy браузер бере лише після стилів, і головна картинка запізнюється (LCP).
 */
export function CoverScene({ scene, still, alt, first, ...options }: CoverSceneProps) {
  const [warm, setWarm] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let timer = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        timer = window.setTimeout(() => setWarm(true), 1500);
      },
      { rootMargin: "50% 0px" },
    );
    observer.observe(root);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div ref={rootRef} className="absolute inset-0">
      <ScenePicture {...options} image={scene.day} still={still?.day} alt={alt} eager={warm} first={first} className="theme-dark:hidden" />
      <ScenePicture {...options} image={scene.night} still={still?.night} alt={alt} eager={warm} first={first} className="hidden theme-dark:block" />
    </div>
  );
}
