import type { Metadata } from "next";
import { Button } from "@/components/Button/Button";
import { NewTabHint } from "@/components/SocialLinks/SocialLinks";
import stickerOhno from "@/src/assets/fox-sticker-ohno.png";
import { StatusPage } from "@/src/components/sections/StatusPage";

export const metadata: Metadata = {
  title: "Сторінку не знайдено — Вікторія Островська",
};

/** 404 для будь-якої неіснуючої адреси. noindex Next додає сам. */
export default function NotFound() {
  return (
    <StatusPage
      sticker={stickerOhno}
      stickerAlt="Лисичка схопилася за голову, малюнок Тоші"
      bubble={"Ой! Цю сторінку\nхтось сховав у лісі"}
      title="404"
      text="Такої сторінки немає або вона переїхала. Кейси поки що — на Behance."
      actions={
        <>
          <Button size="lg" href="/">
            На головну
          </Button>
          <Button
            size="lg"
            variant="secondary"
            href="https://www.behance.net/viktoriiaostrovska"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>
              Кейси на Behance <span aria-hidden="true" className="arrow-nudge">↗</span>
              <NewTabHint />
            </span>
          </Button>
        </>
      }
    />
  );
}
