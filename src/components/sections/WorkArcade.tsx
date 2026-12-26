"use client";

import { getImageProps } from "next/image";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import pawIcon from "@/assets/icon-paw.svg";
import { Button } from "@/components/Button/Button";
import { DeviceMockup, type DeviceScreen } from "@/components/DeviceFrame/DeviceFrame";
import { uiText } from "@/lib/ui-text";
import { CarouselIcon } from "./CarouselPaws";
import { pageContainer, pageGutters } from "./layout";
import "./WorkArcade.css";

/** Мокап однієї теми: 16:9 і кадр телефона для екранів до 640 px. */
interface SceneImage {
  wide: string;
  phone?: string;
}

export interface ArcadeCase {
  title: string;
  href: string;
  summary: string;
  tags: string[];
  /** «UX/UI-дизайнерка · 2026». */
  meta: string;
  /** Готовий мокап для обох тем. Без нього — `cover` у рамках пристроїв на підкладці `tint`. */
  scene?: { day: SceneImage; night: SceneImage };
  cover: { desktop: DeviceScreen; phone?: DeviceScreen };
  /** Клас підкладки: `bg-tint-blue`. */
  tint: string;
}

const wideSizes = "(min-width: 1440px) 930px, (min-width: 1024px) calc(100vw - 456px), calc(100vw - 64px)";
/** Кадр 16:9 у сцені 8:7 ширший за неї: видно лише середину. */
const phoneSizes = "145vw";

/** Мокап однієї теми. `picture` завантажує лише кадр для поточної ширини. */
function ScenePicture({ image, alt, eager, first, className = "" }: { image: SceneImage; alt: string; eager: boolean; first: boolean; className?: string }) {
  const { props } = getImageProps({
    src: image.wide,
    alt,
    width: 1920,
    height: 1080,
    sizes: wideSizes,
    loading: eager ? "eager" : "lazy",
    fetchPriority: first ? "high" : undefined,
  });
  const phone = image.phone && getImageProps({ src: image.phone, alt, width: 1280, height: 720, sizes: phoneSizes }).props;

  return (
    <picture className={className}>
      {phone && <source media="(width < 40rem)" srcSet={phone.srcSet} sizes={phone.sizes} />}
      {/* getImageProps: ті самі адреси й розміри, що в next/image. */}
      {/* eslint-disable-next-line jsx-a11y/alt-text */}
      <img {...props} className="absolute inset-0 size-full object-cover" />
    </picture>
  );
}

function Scene({ item, warm, first }: { item: ArcadeCase; warm: boolean; first: boolean }) {
  const { scene, cover, tint } = item;

  if (!scene) {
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
  // Схована тема (`display: none` + lazy) не завантажується, доки сторінка не відкрилась (`warm`).
  return (
    <>
      <ScenePicture image={scene.day} alt={cover.desktop.alt} eager={warm} first={first} className="theme-dark:hidden" />
      <ScenePicture image={scene.night} alt={cover.desktop.alt} eager={warm} first={first} className="hidden theme-dark:block" />
    </>
  );
}

/**
 * «Мої роботи» — «Ігровий автомат»: рамка й сцена незмінні, вибір кейсу міняє екран. Опис — docs/work.md, «Список робіт».
 * Вкладки за WAI-ARIA: ряд кнопок і картка. З `lg` картка стоїть у списку одразу під своєю назвою.
 */
export function WorkArcade({ cases }: { cases: ArcadeCase[] }) {
  const id = useId();
  const [active, setActive] = useState(0);
  const [warm, setWarm] = useState(false);
  const tabsRef = useRef<HTMLDivElement>(null);

  // Мокапи другої теми — заздалегідь, але після першого екрана: перемикач теми не покаже порожню сцену.
  useEffect(() => {
    const timer = setTimeout(() => setWarm(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  function select(index: number) {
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
    // З `lg` назви стоять стовпчиком, вужче — рядком: там ↑ ↓ прокручують сторінку, як завжди.
    const vertical = window.matchMedia("(width >= 64rem)").matches;
    const last = cases.length - 1;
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
    const index = next < 0 ? last : next > last ? 0 : next;
    select(index);
    (tabsRef.current?.children[index] as HTMLElement | undefined)?.focus({ preventScroll: true });
  }

  return (
    <div className={pageGutters}>
      <div className={`${pageContainer} flex flex-col gap-4`}>
        <h1 className="font-hand text-display font-bold">{uiText.work.title}</h1>

        {cases.length === 0 ? (
          <p className="text-lead">{uiText.work.empty}</p>
        ) : (
          <div className="arcade grid items-start gap-4 rounded-card border border-cabinet-line bg-cabinet">
            <div className="arcade-stage relative isolate aspect-cover overflow-hidden rounded-field lg:order-1">
              {cases.map((item, index) => (
                <div
                  key={item.href}
                  data-active={index === active || undefined}
                  aria-hidden={index !== active}
                  className="arcade-scene absolute inset-0"
                >
                  <Scene item={item} warm={warm} first={index === 0} />
                </div>
              ))}
            </div>

            <div className="flex min-w-0 flex-col gap-3 lg:gap-0">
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
                    <button
                      key={href}
                      type="button"
                      role="tab"
                      id={`${id}-tab-${index}`}
                      aria-selected={selected}
                      tabIndex={selected ? 0 : -1}
                      onClick={() => select(index)}
                      style={{ order: index * 2 }}
                      className={[
                        "flex shrink-0 cursor-pointer items-start gap-2 rounded-field border px-4 py-3 text-left text-button whitespace-nowrap transition-fade",
                        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                        "lg:whitespace-normal lg:not-first:mt-3",
                        selected
                          ? "border-ink bg-surface theme-dark:bg-canvas lg:rounded-b-none lg:border-transparent lg:pt-4 lg:pb-2 lg:text-lead lg:font-bold"
                          : "border-cabinet-line hover:border-ink hover:bg-ink/5",
                      ].join(" ")}
                    >
                      {selected && (
                        <CarouselIcon href={pawIcon.src} viewBox="0 0 20 18" className="mt-1.5 hidden h-4.5 w-5 shrink-0 text-accent lg:block" />
                      )}
                      <span className="min-w-0 wrap-break-word">{title}</span>
                    </button>
                  );
                })}
              </div>

              {cases.map(({ title, href, summary, meta, tags }, index) => (
                <div
                  key={href}
                  role="tabpanel"
                  aria-labelledby={`${id}-tab-${index}`}
                  hidden={index !== active}
                  style={{ order: index * 2 + 1 }}
                  className="arcade-panel lg:-mt-px"
                >
                  <div className="flex flex-col gap-3 rounded-field bg-surface p-4 theme-dark:bg-canvas md:p-6 lg:rounded-t-none lg:p-4 lg:pt-0">
                    {/* З `lg` назву вже видно в кнопці над карткою. */}
                    <h2 className="flex items-start gap-3 text-lead font-bold lg:sr-only">
                      <CarouselIcon href={pawIcon.src} viewBox="0 0 20 18" className="mt-1.5 h-4.5 w-5 shrink-0 text-accent" />
                      <span className="min-w-0 wrap-break-word">{title}</span>
                    </h2>
                    <p className="text-body text-pretty lg:text-small">{summary}</p>
                    <div className="text-small text-ink-muted">
                      <p>{meta}</p>
                      {tags.length > 0 && (
                        <p>
                          <span className="sr-only">{uiText.work.tagsLabel}: </span>
                          {tags.join(" · ")}
                        </p>
                      )}
                    </div>
                    <Button href={href} className="w-full">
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
        )}
      </div>
    </div>
  );
}
