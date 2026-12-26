"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";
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
import { useCarousel } from "./useCarousel";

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

const photoLabel = (first: number, last: number) =>
  first === last ? `Фото ${first + 1} з ${photos.length}` : `Фото ${first + 1}–${last + 1} з ${photos.length}`;

/**
 * Галерея секції «Поза роботою»: 8 фото 4:5, карусель на всіх ширинах.
 *
 * Нативна прокрутка зі scroll-snap, як «Як я працюю» (useCarousel, CarouselControls): 375 — по одному фото (видно край
 * наступного), лапки без стрілок; 768 — по 2 фото; 1024 і 1440 — по 4 в ряд; стрілки «назад» / «далі» з 768. Ширину фото
 * і положення прокрутки задає AboutGallery.css. Фото — кнопка: клік відкриває перегляд на весь екран (GalleryViewer).
 */
export function AboutGallery() {
  const listId = useId();
  const { listRef, stops, active, goTo } = useCarousel<HTMLUListElement>(photos.length, photoLabel);
  const [viewing, setViewing] = useState<number | null>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  return (
    <div className="flex flex-col gap-6">
      <ul
        id={listId}
        ref={listRef}
        data-reveal-row=""
        aria-label="Фото поза роботою"
        className="relative flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain scrollbar-none md:gap-6"
      >
        {photos.map(({ src, alt }, i) => (
          <li key={alt} data-reveal="photo" className="gallery-item relative aspect-gallery w-70 shrink-0 overflow-hidden rounded-card bg-surface">
            <button
              type="button"
              ref={(node) => {
                buttons.current[i] = node;
              }}
              aria-label={`Відкрити фото на весь екран: ${alt}`}
              aria-haspopup="dialog"
              onClick={() => setViewing(i)}
              // Контур всередині фото: рамку стрічки обрізає overflow.
              className="absolute inset-0 block size-full cursor-zoom-in rounded-card focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-accent"
            >
              <Image
                src={src}
                alt=""
                fill
                // 306 (1440), чверть контенту (1024), половина (768), 280 (375).
                sizes="(min-width: 1440px) 306px, (min-width: 1024px) calc(25vw - 54px), (min-width: 768px) calc(50vw - 44px), 280px"
                placeholder="blur"
                className="object-cover"
              />
            </button>
          </li>
        ))}
      </ul>

      <CarouselControls
        listId={listId}
        stops={stops}
        active={active}
        goTo={goTo}
        prevLabel="Попередні фото"
        nextLabel="Наступні фото"
        groupLabel="Гортання фото"
      />

      <GalleryViewer
        photos={photos}
        index={viewing}
        onIndexChange={setViewing}
        onClose={(last) => {
          setViewing(null);
          // Після того, як браузер сам поверне фокус на фото, з якого відкрили перегляд: ми ведемо на те, яке дивилися останнім.
          requestAnimationFrame(() => buttons.current[last]?.focus());
        }}
      />
    </div>
  );
}
