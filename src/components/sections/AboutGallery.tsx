"use client";

import Image from "next/image";
import { useId } from "react";
import recordsPhoto from "@/src/assets/gallery-1-plativky.jpg";
import vyshyvankyPhoto from "@/src/assets/gallery-2-vyshyvanky.jpg";
import lokiPhoto from "@/src/assets/gallery-3-loki-sad.jpg";
import cheesecakePhoto from "@/src/assets/gallery-4-chizkeik-horishky.jpg";
import animePhoto from "@/src/assets/gallery-5-anime-polytsia.jpg";
import fantasyBooksPhoto from "@/src/assets/gallery-6-fentezi-knyhy.jpg";
import harryPotterPhoto from "@/src/assets/gallery-7-harry-potter.jpg";
import elfPhoto from "@/src/assets/gallery-8-elf.jpg";
import { CarouselPaws, focusRing } from "./CarouselPaws";
import { useCarousel } from "./useCarousel";

/** Підписи — дослівно з docs/about.md, розділ about-outside. */
const photos = [
  { src: recordsPhoto, alt: "Мої вінілові платівки" },
  { src: vyshyvankyPhoto, alt: "Я з чоловіком у вишиванках" },
  { src: lokiPhoto, alt: "Наш кіт Локі в саду" },
  { src: cheesecakePhoto, alt: "Чізкейк з горішками, який я спекла" },
  { src: animePhoto, alt: "Полиця з аніме-фігурками" },
  { src: fantasyBooksPhoto, alt: "Мої фентезі-книги" },
  { src: harryPotterPhoto, alt: "Полиця з «Гаррі Поттером» українською і німецькою" },
  { src: elfPhoto, alt: "Я в образі ельфійки" },
];

const photoLabel = (first: number, last: number) =>
  first === last ? `Фото ${first + 1} з ${photos.length}` : `Фото ${first + 1}–${last + 1} з ${photos.length}`;

/**
 * Галерея секції «Поза роботою»: 8 фото 4:5.
 *
 * 1440 і 1024 — два рядки по чотири; 768 — чотири рядки по два; 375 — стрічка зі scroll-snap по одному фото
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
