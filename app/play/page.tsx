import type { Metadata } from "next";
import { Button } from "@/components/Button/Button";
import stickerMuhehehe from "@/src/assets/fox-sticker-muhehehe.png";
import { StatusPage } from "@/src/components/sections/StatusPage";

export const metadata: Metadata = {
  title: "Лисичка-бігунка — скоро",
  robots: { index: false },
};

/** Заглушка гри, поки її немає. Футер без бульбашки гри: вона вела б на цю ж сторінку. */
export default function Play() {
  return (
    <StatusPage
      sticker={stickerMuhehehe}
      stickerAlt="Лисичка хитро всміхається, малюнок Тоші"
      bubble={"Тсс… гру ще\nдопилюю!"}
      title="Скоро"
      text="Лисичка-бігунка ще вчиться бігати. Загляньте трохи згодом — тут буде гра й рейтинг."
      actions={
        <Button size="lg" href="/">
          На головну
        </Button>
      }
      showGame={false}
    />
  );
}
