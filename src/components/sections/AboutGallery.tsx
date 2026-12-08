"use client";

import Image from "next/image";
import { useId } from "react";
import elfPhoto from "@/src/assets/about-gallery-1.jpg";
import alicePhoto from "@/src/assets/about-gallery-2.jpg";
import puppyPhoto from "@/src/assets/about-gallery-3.jpg";
import avatarPhoto from "@/src/assets/about-gallery-4.jpg";
import { CarouselPaws, focusRing } from "./CarouselPaws";
import { useCarousel } from "./useCarousel";

/** Підписи — дослівно з docs/about.md, розділ about-outside. */
const photos = [
  { src: elfPhoto, alt: "Вікторія в образі ельфійки з луком" },
  { src: alicePhoto, alt: "Вікторія нюхає велику паперову квітку на фотозоні в стилі «Аліси в Країні чудес»" },
  { src: puppyPhoto, alt: "Вікторія з цуценям на руках" },
  { src: avatarPhoto, alt: "Вікторія в гримі й костюмі на-ві з «Аватара»" },
];

const photoLabel = (first: number, last: number) =>
  first === last ? `Фото ${first + 1} з ${photos.length}` : `Фото ${first + 1}–${last + 1} з ${photos.length}`;

/**
 * Галерея секції «Поза роботою»: 4 фото 4:5.
 *
 * 1440 і 1024 — чотири в рядок; 768 — сітка 2 × 2; 375 — стрічка зі scroll-snap по одному фото
 * (видно край наступного) і лапки під нею, як у «Як я працюю» на головній (useCarousel, CarouselPaws).
 */
export function AboutGallery() {
  const listId = useId();
  const { listRef, stops, active, scrollable, goTo } = useCarousel<HTMLUListElement>(photos.length, photoLabel);

  return (
    <div className="flex flex-col gap-6">
      <ul
        id={listId}
        ref={listRef}
        aria-label="Фото поза роботою"
        tabIndex={scrollable ? 0 : undefined}
        className={`relative flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain scrollbar-none md:grid md:grid-cols-2 md:gap-6 md:overflow-visible lg:grid-cols-4 ${focusRing}`}
      >
        {photos.map(({ src, alt }) => (
          <li
            key={alt}
            className="relative aspect-gallery w-70 shrink-0 snap-start overflow-hidden rounded-card bg-surface md:w-auto"
          >
            <Image
              src={src}
              alt={alt}
              fill
              // 306 (1440), чверть контенту (1024), половина (768), 280 (375).
              sizes="(min-width: 1440px) 306px, (min-width: 1024px) calc(25vw - 54px), (min-width: 768px) calc(50vw - 44px), 280px"
              placeholder="blur"
              className="object-cover"
            />
          </li>
        ))}
      </ul>

      <div role="group" aria-label="Гортання фото" className="flex justify-center md:hidden">
        <CarouselPaws listId={listId} stops={stops} active={active} onSelect={goTo} />
      </div>
    </div>
  );
}
