import Link from "next/link";
import iconArrow from "@/assets/icon-arrow-right.svg";
import "@/components/Button/Arrow.css";
import { DeviceMockup, type DeviceScreen } from "@/components/DeviceFrame/DeviceFrame";
import { Icon } from "@/components/SocialLinks/SocialLinks";
import { uiText } from "@/lib/ui-text";
import { CoverScene, type Scene } from "./CoverScene";

export interface OtherWorkItem {
  title: string;
  summary: string;
  href: string;
  /** Обкладинка-сцена за темою. Без неї — `cover` у рамках пристроїв. */
  scene?: Scene;
  cover: { desktop: DeviceScreen; phone?: DeviceScreen };
  /** Клас підкладки цього кейсу: `bg-tint-green`. */
  tint: string;
}

/** Велика картка кейсу. Посилання одне, на назві; його `::after` — на всю картку. */
function OtherWorkCard({ title, summary, href, scene, cover, tint }: OtherWorkItem) {
  return (
    <article
      className={`group relative flex flex-col gap-6 overflow-hidden rounded-field px-4 pt-6 lg:min-h-85 lg:flex-row lg:items-stretch lg:gap-12 lg:py-0 lg:pl-12 ${scene ? "lg:pr-0" : "lg:pr-8"} ${tint}`}
    >
      <div className="flex flex-col gap-3 lg:w-2/5 lg:justify-center lg:py-12">
        <h3 className="font-display text-heading-sm text-balance wrap-break-word xl:text-title-sm">
          <Link
            href={href}
            className="group-hover:underline after:absolute after:inset-0 after:z-10 after:rounded-field focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-accent"
          >
            {title}
          </Link>
        </h3>
        <p className="line-clamp-3 text-body md:text-lead">{summary}</p>
        {/* Підказка для ока: скрінрідер уже чує посилання з назвою. ink, а не accent: на підкладці accent менше 4,5 : 1. */}
        <p aria-hidden="true" className="flex items-center gap-2 text-button">
          {uiText.common.readCase}
          <Icon src={iconArrow.src} size={20} className="arrow-nudge" />
        </p>
      </div>

      {scene ? (
        // Сцена — до самих країв картки: вужче `lg` під текстом, з `lg` — уся права частина.
        <div className="relative -mx-4 aspect-cover lg:mx-0 lg:aspect-auto lg:flex-1">
          <CoverScene
            scene={{ day: { wide: scene.day.wide }, night: { wide: scene.night.wide } }}
            alt={cover.desktop.alt}
            sizes={{ wide: "(min-width: 1440px) 680px, (min-width: 1024px) 55vw, 95vw" }}
          />
        </div>
      ) : (
        /* Нижній край картки обрізає мокап, як у макеті. */
        <div className="relative h-48 md:h-80 lg:h-auto lg:flex-1">
          <div className="absolute inset-x-0 top-0 lg:top-11">
            <DeviceMockup
              {...cover}
              cropped
              sizes={{
                desktop: "(min-width: 1024px) 540px, 90vw",
                phone: "(min-width: 1024px) 145px, 36vw",
              }}
            />
          </div>
        </div>
      )}
    </article>
  );
}

/** «Інші роботи» в кінці кейсу: щонайбільше дві картки, починаючи з наступного кейсу. Немає інших кейсів — немає блоку. */
export function OtherWork({ items }: { items: OtherWorkItem[] }) {
  if (items.length === 0) return null;

  return (
    <aside aria-labelledby="other-work-title" data-line="top" className="flex flex-col gap-6 border-t border-line pt-8 md:gap-8 md:pt-12">
      <h2 id="other-work-title" data-reveal="title" className="font-hand text-heading font-bold">
        {uiText.case.otherWork}
      </h2>
      <ul role="list" className="flex flex-col gap-4 md:gap-6">
        {items.map((item) => (
          <li key={item.href} data-reveal="card">
            <OtherWorkCard {...item} />
          </li>
        ))}
      </ul>
    </aside>
  );
}
