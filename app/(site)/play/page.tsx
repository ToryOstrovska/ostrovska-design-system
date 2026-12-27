import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Button } from "@/components/Button/Button";
import stickerMuhehehe from "@/src/assets/fox-sticker-muhehehe.png";
import { StatusPage } from "@/src/components/sections/StatusPage";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Лисичка-бігунка – скоро",
    path: "/play",
    description: "Невелика гра з піксельною лисичкою на сайті Вікторії Островської. Скоро тут.",
  }),
  robots: { index: false },
};

/** Заглушка гри, поки її немає. Бульбашку гри на /play ховає сам футер: вона вела б на цю ж сторінку. */
export default function Play() {
  return (
    <StatusPage
      sticker={stickerMuhehehe}
      stickerAlt="Лисичка хитро всміхається, малюнок Тоші"
      bubble={"Тсс… гру ще\nдопилюю!"}
      title="Скоро"
      text="Лисичка-бігунка ще вчиться бігати. Загляньте трохи згодом – тут буде гра й рейтинг."
      actions={
        <Button size="lg" href="/">
          На головну
        </Button>
      }
    />
  );
}
