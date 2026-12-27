"use client";

import { Button } from "@/components/Button/Button";
import { useText } from "@/i18n/client";
import stickerOhno from "@/src/assets/fox-sticker-ohno.png";
import { StatusPage } from "./StatusPage";

/** Вміст 404. Стоїть у `app/global-not-found.tsx` (невідома адреса) і `app/(site)/not-found.tsx` (`notFound()` у сторінці). */
export function NotFoundPage() {
  const { notFound: text, work } = useText("common");
  return (
    <StatusPage
      fade
      sticker={stickerOhno}
      stickerAlt={text.stickerAlt}
      bubble={text.bubble}
      title={text.title}
      text={text.text}
      actions={
        <>
          <Button size="lg" href="/">
            {text.home}
          </Button>
          <Button size="lg" variant="secondary" href="/work">
            {work.title}
          </Button>
        </>
      }
    />
  );
}
