import Link from "next/link";
import iconArrow from "@/assets/icon-arrow-right.svg";
import "@/components/Button/Arrow.css";
import { DeviceMockup, type DeviceScreen } from "@/components/DeviceFrame/DeviceFrame";
import { Icon } from "@/components/SocialLinks/SocialLinks";
import { uiText } from "@/lib/ui-text";

export interface NextCaseProps {
  title: string;
  summary: string;
  href: string;
  /** Та сама обкладинка, що в шапці кейсу. */
  cover: { desktop: DeviceScreen; phone?: DeviceScreen };
  /** Клас підкладки наступного кейсу: `bg-tint-green`. */
  tint: string;
}

/** «Наступний кейс»: велика картка в кінці сторінки. Посилання одне, на назві; його `::after` — на всю картку. */
export function NextCase({ title, summary, href, cover, tint }: NextCaseProps) {
  return (
    <aside aria-label={uiText.common.nextCase} className="border-t border-line pt-8 md:pt-12">
      <div
        className={`group relative flex flex-col gap-6 overflow-hidden rounded-field px-4 pt-6 lg:min-h-85 lg:flex-row lg:items-stretch lg:gap-12 lg:py-0 lg:pr-8 lg:pl-12 ${tint}`}
      >
        <div className="flex flex-col gap-3 lg:w-2/5 lg:justify-center lg:py-12">
          <p className="text-body text-ink-muted">{uiText.common.nextCase}</p>
          <h2 className="font-display text-heading-sm text-balance wrap-break-word xl:text-title-sm">
            <Link
              href={href}
              className="group-hover:underline after:absolute after:inset-0 after:z-10 after:rounded-field focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-accent"
            >
              {title}
            </Link>
          </h2>
          <p className="line-clamp-3 text-body md:text-lead">{summary}</p>
          {/* Підказка для ока: скрінрідер уже чує посилання з назвою. ink, а не accent: на підкладці accent менше 4,5 : 1. */}
          <p aria-hidden="true" className="flex items-center gap-2 text-button">
            {uiText.common.readCase}
            <Icon src={iconArrow.src} size={20} className="arrow-nudge" />
          </p>
        </div>

        {/* Нижній край картки обрізає мокап, як у макеті. */}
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
      </div>
    </aside>
  );
}
