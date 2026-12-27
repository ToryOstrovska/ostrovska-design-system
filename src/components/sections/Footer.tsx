"use client";

import { usePathname } from "next/navigation";
import iconArrow from "@/assets/icon-arrow-right.svg";
import "@/components/Button/Arrow.css";
import iconGamepad from "@/assets/icon-gamepad.svg";
import { PageLink } from "@/components/PageLink/PageLink";
import { PixelFooterStrip } from "@/components/PixelFooterStrip/PixelFooterStrip";
import { linkClass, NewTabHint, SocialLinks } from "@/components/SocialLinks/SocialLinks";
import { useText } from "@/i18n/client";
import { splitLocale } from "@/lib/i18n";
import { pageContainer, pageGutters } from "./layout";

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-canvas";

/** Посилання на сторінки сайту, під соцмережами. Дві групи: коли рядок не вміщується (телефон, планшет), юридичні сторінки переходять униз; на телефоні вони ще й одна під одною. */
const pageLinks = [
  ["/work", "/about", "/contact"],
  ["/impressum", "/datenschutz"],
] as const;

type PagePath = (typeof pageLinks)[number][number];

/** Назва сторінки у футері. */
function PageName({ path }: { path: PagePath }) {
  const { navigation, footer } = useText("common");
  switch (path) {
    case "/work":
      return navigation.items.work;
    case "/about":
      return navigation.items.about;
    case "/contact":
      return navigation.items.contact;
    case "/datenschutz":
      return footer.privacy;
    case "/impressum":
      return (
        // Один елемент: посилання — `inline-flex gap-2`, окремі шматки тексту розʼїхалися б.
        <span>
          {footer.impressum.before}
          <span lang="de">{footer.impressum.german}</span>
          {footer.impressum.after}
        </span>
      );
  }
}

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
  const text = useText("common").footer.game;
  return (
    <div className={pageGutters}>
      <div className={`flex justify-end pt-8 md:pt-2 ${pageContainer}`}>
        <div className="relative z-10 mr-2 -mb-3.5 border-2 border-ink bg-canvas px-4 pt-2 md:mr-11 md:-mb-1.5 xl:mr-17">
          <p className="font-hand text-hand">{text.title}</p>
          <p className="text-small">{text.text}</p>
          <PageLink
            href="/play"
            className="mb-1 inline-flex min-h-11 items-center gap-2 text-button decoration-2 underline-offset-4 underline-reveal hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <Icon src={iconGamepad.src} />
            {text.play}
            <span className="sr-only">{text.playHint}</span>
            <Icon src={iconArrow.src} className="arrow-nudge" />
          </PageLink>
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
 * Футер сайту, один на всі сторінки — в app/SiteShell.tsx (макет «Футер»: 353:76875 і сусідні).
 * Тексти й адреси — з docs/layout.md, розділ footer.
 * Верх — клітинка `bg-grid`: продовжує останню зону сторінки (`bg-grid-end`).
 * Зверху — піксельний край з лисичкою (декор, aria-hidden), під ним смуга `bg-ink` з текстом `canvas`:
 * у темній темі токени міняються місцями, і смуга стає світлою, як у макеті.
 * Контур фокусу на смузі — `canvas` (колір тексту), бо `accent` на світлій смузі темної теми не дає контрасту 3:1.
 */
export function Footer({ showGame: showGameProp }: FooterProps) {
  const text = useText("common").footer;
  const pathname = usePathname();
  const showGame = showGameProp ?? splitLocale(pathname ?? "").path !== "/play";

  return (
    <footer id="footer" className="bg-grid text-ink">
      {showGame && <GameBubble />}
      <PixelFooterStrip tail={showGame} className={pageGutters} innerClassName={pageContainer} />

      <div className={`bg-ink pt-4 pb-8 text-canvas md:pt-8 ${pageGutters}`}>
        <div className={`flex flex-col items-center gap-2 text-center md:items-start md:gap-3 md:text-left ${pageContainer}`}>
          <SocialLinks />
          {/* 48 px на дотикових ширинах (375, 768), 24 — з lg. */}
          <nav aria-label={text.pagesLabel} className="flex flex-wrap justify-center gap-x-6 md:justify-start">
            {pageLinks.map((pair) => (
              <ul key={pair[0]} className="flex flex-wrap justify-center gap-x-6">
                {pair.map((path) => (
                  <li key={path}>
                    <PageLink href={path} className={`${linkClass} lg:min-h-6 focus-visible:outline-canvas`}>
                      <PageName path={path} />
                    </PageLink>
                  </li>
                ))}
              </ul>
            ))}
          </nav>
          <p className="text-small">
            {text.copyright}
            <span className="hidden md:inline"> · </span>
            <br className="md:hidden" />
            {text.stickers}{" "}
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
