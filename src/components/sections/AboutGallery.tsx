"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import recordsPhoto from "@/src/assets/gallery-1-plativky.jpg";
import vyshyvankyPhoto from "@/src/assets/gallery-2-vyshyvanky.jpg";
import lokiPhoto from "@/src/assets/gallery-3-loki-sad.jpg";
import cheesecakePhoto from "@/src/assets/gallery-4-chizkeik-horishky.jpg";
import animePhoto from "@/src/assets/gallery-5-anime-polytsia.jpg";
import fantasyBooksPhoto from "@/src/assets/gallery-6-fentezi-knyhy.jpg";
import harryPotterPhoto from "@/src/assets/gallery-7-harry-potter.jpg";
import elfPhoto from "@/src/assets/gallery-8-elf.jpg";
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

/** Нахил поляроїдів, по черзі: сусіди в ряду й у стовпчику завжди нахилені по-різному. */
const tilts = ["-rotate-3", "rotate-2", "-rotate-2", "rotate-3", "rotate-2", "-rotate-3", "rotate-3", "-rotate-2"];

/**
 * Галерея секції «Поза роботою»: 8 фото-поляроїдів із підписом від руки. 375 – по одному (у два ряди підписи були б
 * задрібні), 768 – 2 в ряд, з 1024 – 4. Поляроїд – кнопка: клік відкриває перегляд на весь екран (GalleryViewer).
 * Рамка світла й у темній темі (`data-theme="light"`), як у `PolaroidCard`; контур фокусу – з теми сторінки.
 */
export function AboutGallery() {
  const [viewing, setViewing] = useState<number | null>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  return (
    <div data-reveal="photo">
      <ul role="list" aria-label="Фото поза роботою" className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-4 xl:gap-6">
        {photos.map(({ src, alt }, i) => (
          <li key={alt} className="mx-auto w-full max-w-80">
            <button
              type="button"
              ref={(node) => {
                buttons.current[i] = node;
              }}
              aria-label={`Відкрити фото на весь екран: ${alt}`}
              aria-haspopup="dialog"
              onClick={() => setViewing(i)}
              className={`group block size-full cursor-zoom-in text-left transition-press focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${tilts[i % tilts.length]}`}
            >
              {/* Усередині кнопки – лише span: figure й div у <button> заборонені. */}
              <span data-theme="light" className="flex size-full flex-col gap-3 border border-line bg-surface transition-fade group-hover:border-ink-muted p-4 shadow-md lg:p-3 xl:p-4">
                <span className="relative block aspect-gallery w-full overflow-hidden bg-canvas">
                  <Image
                    src={src}
                    alt=""
                    fill
                    // Ширина картки мінус рамка: 272 (1440), чверть контенту (1024), 286 (768 і 375).
                    sizes="(min-width: 1440px) 272px, (min-width: 1024px) calc(25vw - 80px), 286px"
                    placeholder="blur"
                    className="object-cover"
                  />
                </span>
                {/* Місце на два рядки, щоб рамки в ряду були однакові. На 1024 картка вузька: дрібніше, зате теж у два рядки. */}
                <span className="block min-h-14 font-hand text-hand text-ink lg:min-h-12 lg:text-body lg:font-bold xl:min-h-14 xl:text-hand">{alt}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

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
