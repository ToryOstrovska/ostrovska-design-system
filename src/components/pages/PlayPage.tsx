import { getText } from "@/i18n/server";
import type { Lang } from "@/lib/i18n";
import { Button } from "@/components/Button/Button";
import stickerMuhehehe from "@/src/assets/fox-sticker-muhehehe.png";
import { StatusPage } from "@/src/components/sections/StatusPage";

/** Заглушка гри, поки її немає. Бульбашку гри на /play ховає сам футер: вона вела б на цю ж сторінку. */
export function PlayPage({ lang }: { lang: Lang }) {
  const text = getText(lang, "play");
  return (
    <StatusPage
      sticker={stickerMuhehehe}
      stickerAlt={text.stickerAlt}
      bubble={text.bubble}
      title={text.title}
      text={text.text}
      actions={
        <Button size="lg" href="/">
          {text.home}
        </Button>
      }
    />
  );
}
