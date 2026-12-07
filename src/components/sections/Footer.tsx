import { PixelFooterStrip } from "@/components/PixelFooterStrip/PixelFooterStrip";
import { NewTabHint, SocialLinks } from "@/components/SocialLinks/SocialLinks";
import { pageContainer, pageGutters } from "./layout";

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-canvas";

/**
 * Футер сторінки (макет «Футер»: 353:76875 і сусідні). Тексти й адреси — з docs/homepage.md, розділ footer.
 * Зверху — піксельний край з лисичкою (декор, aria-hidden), під ним смуга `bg-ink` з текстом `canvas`:
 * у темній темі токени міняються місцями, і смуга стає світлою, як у макеті.
 * Контур фокусу на смузі — `canvas` (колір тексту), бо `accent` на світлій смузі темної теми не дає контрасту 3:1.
 */
export function Footer() {
  return (
    <footer id="footer" className="text-ink">
      <PixelFooterStrip className={pageGutters} innerClassName={pageContainer} />

      <div className={`bg-ink pt-4 pb-8 text-canvas md:pt-8 ${pageGutters}`}>
        <div className={`flex flex-col items-center gap-2 text-center md:items-start md:gap-3 md:text-left ${pageContainer}`}>
          <SocialLinks />
          <p className="text-small">
            © 2026 Вікторія Островська
            <span className="hidden md:inline"> · </span>
            <br className="md:hidden" />
            Стікери:{" "}
            <a
              href="https://nomotakitoga.straw.page"
              target="_blank"
              rel="noopener noreferrer"
              className={`underline decoration-1 underline-offset-2 hover:decoration-2 ${focusRing}`}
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
