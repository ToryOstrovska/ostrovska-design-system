import { Button } from "@/components/Button/Button";
import stickerOhno from "@/src/assets/fox-sticker-ohno.png";
import { StatusPage } from "./StatusPage";

/** Вміст 404. Стоїть у `app/global-not-found.tsx` (невідома адреса) і `app/(site)/not-found.tsx` (`notFound()` у сторінці). */
export function NotFoundPage() {
  return (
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
  );
}
