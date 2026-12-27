import { redirect } from "next/navigation";
import { Button } from "@/components/Button/Button";
import { dictionaries } from "@/i18n";
import { UkTexts } from "@/i18n/uk/provider";
import { localePath, type Lang } from "@/lib/i18n";
import { getPreviewWork } from "@/lib/preview";
import { previewText } from "@/lib/preview-text";
import { getTagNames, workHref, type Work } from "@/lib/work";
import { getSitePages } from "@/lib/work-pages";
import stickerOhno from "@/src/assets/fox-sticker-ohno.png";
import { CaseView } from "./CaseView";
import { ExitPreview, PreviewBanner } from "./PreviewBanner";
import { StatusPage } from "./StatusPage";

/**
 * Превʼю кейсу з GitHub (docs/work.md, «Превʼю»). Доступ перевіряється тут, на кожен запит.
 * Адмінка не знає напряму й завжди веде на /work/<slug>: кейс автоматизації переходить на свою адресу звідси.
 */
export async function CasePreview({ direction, slug, lang }: { direction: Work["direction"]; slug: string; lang: Lang }) {
  const result = await getPreviewWork(slug, lang);

  if (result.problem) {
    const { title, text } = previewText.problems[result.problem];
    return (
      <StatusPage
        sticker={stickerOhno}
        stickerAlt={previewText.stickerAlt}
        bubble={previewText.bubble}
        title={title}
        text={text}
        actions={
          <>
            <Button size="lg" href="/keystatic">
              {previewText.openAdmin}
            </Button>
            <ExitPreview size="lg" className="w-full" />
          </>
        }
      />
    );
  }

  if (result.work.direction !== direction) redirect(localePath(lang, workHref(result.work.direction, slug)));

  // Кейс можна переглянути й до перекладу словників: тоді підписи навколо нього українські.
  const { common, work } = dictionaries[lang];
  const textLang = common && work ? lang : "uk";
  const view = (
    <CaseView work={result.work} others={result.others} tagNames={await getTagNames(textLang)} lang={textLang} underHeader={false} />
  );

  return (
    <>
      <PreviewBanner branch={result.branch} />
      {textLang === lang ? view : <UkTexts pages={await getSitePages()}>{view}</UkTexts>}
    </>
  );
}
