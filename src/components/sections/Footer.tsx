"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import iconArrow from "@/assets/icon-arrow-right.svg";
import "@/components/Button/Arrow.css";
import iconGamepad from "@/assets/icon-gamepad.svg";
import { PixelFooterStrip } from "@/components/PixelFooterStrip/PixelFooterStrip";
import { linkClass, NewTabHint, SocialLinks } from "@/components/SocialLinks/SocialLinks";
import { pageContainer, pageGutters } from "./layout";

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-canvas";

/** Посилання на сторінки сайту, під соцмережами. Дві групи: коли рядок не вміщується (телефон, планшет), юридичні сторінки переходять униз; на телефоні вони ще й одна під одною. */
const pageLinks: { label: ReactNode; href: string }[][] = [
  [
    { label: "Роботи", href: "/work" },
    { label: "Про мене", href: "/about" },
    { label: "Контакти", href: "/contact" },
  ],
  [
    {
      label: (
        // Один елемент: посилання — `inline-flex gap-2`, окремі шматки тексту розʼїхалися б.
        <span>
          Правова інформація (<span lang="de">Impressum</span>)
        </span>
      ),
      href: "/impressum",
    },
    { label: "Політика конфіденційності", href: "/datenschutz" },
  ],
];

function Icon({ src, className = "" }: { src: string; className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={`size-5 shrink-0 ${className}`.trim()} aria-hidden="true">
      <use href={`${src}#icon`} />
    </svg>
  );
}

/**
 * Бульбашка «Лисичка-бігунка» (макет 329:49768): прямокутна, без радіуса. Стоїть над піксельним краєм
 * (до `md` над нею більший відступ: там біля верху футера спиняється «Нагору») і заходить на край відʼємним відступом, щоб торкнутися піксельного «хвостика» біля лисички.
 */
function GameBubble() {
  return (
    <div className={pageGutters}>
      <div className={`flex justify-end pt-8 md:pt-2 ${pageContainer}`}>
        <div className="relative z-10 mr-2 -mb-3.5 border-2 border-ink bg-canvas px-4 pt-2 md:mr-11 md:-mb-1.5 xl:mr-17">
          <p className="font-hand text-hand">Лисичка-бігунка</p>
          <p className="text-small">Гра скоро буде тут</p>
          <Link
            href="/play"
            className="mb-1 inline-flex min-h-11 items-center gap-2 text-button decoration-2 underline-offset-4 underline-reveal hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <Icon src={iconGamepad.src} />
            Грати
            <span className="sr-only"> в «Лисичку-бігунку», гра ще готується</span>
            <Icon src={iconArrow.src} className="arrow-nudge" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export interface FooterProps {
  /** Бульбашка гри над краєм із посиланням на /play. Без значення — за адресою: є всюди, крім самої /play. */
  showGame?: boolean;
}

/**
 * Футер сайту, один на всі сторінки — в app/layout.tsx (макет «Футер»: 353:76875 і сусідні).
 * Тексти й адреси — з docs/layout.md, розділ footer.
 * Верх — клітинка `bg-grid`: продовжує останню зону сторінки (`bg-grid-end`).
 * Зверху — піксельний край з лисичкою (декор, aria-hidden), під ним смуга `bg-ink` з текстом `canvas`:
 * у темній темі токени міняються місцями, і смуга стає світлою, як у макеті.
 * Контур фокусу на смузі — `canvas` (колір тексту), бо `accent` на світлій смузі темної теми не дає контрасту 3:1.
 */
export function Footer({ showGame: showGameProp }: FooterProps) {
  const pathname = usePathname();
  const showGame = showGameProp ?? pathname !== "/play";

  return (
    <footer id="footer" className="bg-grid text-ink">
      {showGame && <GameBubble />}
      <PixelFooterStrip tail={showGame} className={pageGutters} innerClassName={pageContainer} />

      <div className={`bg-ink pt-4 pb-8 text-canvas md:pt-8 ${pageGutters}`}>
        <div className={`flex flex-col items-center gap-2 text-center md:items-start md:gap-3 md:text-left ${pageContainer}`}>
          <SocialLinks />
          {/* 48 px на дотикових ширинах (375, 768), 24 — з lg. */}
          <nav aria-label="Сторінки сайту" className="flex flex-wrap justify-center gap-x-6 md:justify-start">
            {pageLinks.map((pair) => (
              <ul key={pair[0].href} className="flex flex-wrap justify-center gap-x-6">
                {pair.map(({ label, href }) => (
                  <li key={href}>
                    <Link href={href} className={`${linkClass} lg:min-h-6 focus-visible:outline-canvas`}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            ))}
          </nav>
          <p className="text-small">
            © 2026 Вікторія Островська
            <span className="hidden md:inline"> · </span>
            <br className="md:hidden" />
            Стікери:{" "}
            <a
              href="https://nomotakitoga.straw.page"
              target="_blank"
              rel="noopener noreferrer"
              className={`underline underline-fade decoration-1 underline-offset-2 hover:decoration-2 ${focusRing}`}
            >
              Tosha
              <NewTabHint />
            </a>{" "}
            · nomotakitoga.straw.page
          </p>
        </div>
      </div>
    </footer>
  );
}
