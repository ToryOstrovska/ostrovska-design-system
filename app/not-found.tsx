import type { Metadata } from "next";
import { Suspense } from "react";
import { Button } from "@/components/Button/Button";
import stickerOhno from "@/src/assets/fox-sticker-ohno.png";
import { StatusPage } from "@/src/components/sections/StatusPage";
import { pageMetadata } from "@/lib/seo";
import { SiteShell } from "./SiteShell";

export const metadata: Metadata = pageMetadata({
  title: "Сторінку не знайдено – Вікторія Островська",
  description: "Такої сторінки немає або вона переїхала.",
});

/** 404 для будь-якої неіснуючої адреси. noindex Next додає сам. */
export default function NotFound() {
  return (
    // Next пререндерить 404 разом з кожним маршрутом, зокрема /keystatic/[[...params]],
    // де usePathname шапки без Suspense ламає збірку.
    <Suspense>
      <SiteShell>
        <StatusPage
          fade
          sticker={stickerOhno}
          stickerAlt="Лисичка схопилася за голову, малюнок Тоші"
          bubble={"Ой! Цю сторінку\nхтось сховав у лісі"}
          title="404"
          text="Такої сторінки немає або вона переїхала."
          actions={
            <>
              <Button size="lg" href="/">
                На головну
              </Button>
              <Button size="lg" variant="secondary" href="/work">
                Мої роботи
              </Button>
            </>
          }
        />
      </SiteShell>
    </Suspense>
  );
}
