import { redirect } from "next/navigation";
import { Button } from "@/components/Button/Button";
import { getPreviewWork } from "@/lib/preview";
import { previewText } from "@/lib/preview-text";
import { getTagNames, workHref, type Work } from "@/lib/work";
import stickerOhno from "@/src/assets/fox-sticker-ohno.png";
import { CaseView } from "./CaseView";
import { ExitPreview, PreviewBanner } from "./PreviewBanner";
import { StatusPage } from "./StatusPage";

/**
 * Превʼю кейсу з GitHub (docs/work.md, «Превʼю»). Доступ перевіряється тут, на кожен запит.
 * Адмінка не знає напряму й завжди веде на /work/<slug>: кейс автоматизації переходить на свою адресу звідси.
 */
export async function CasePreview({ direction, slug }: { direction: Work["direction"]; slug: string }) {
  const result = await getPreviewWork(slug);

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

  if (result.work.direction !== direction) redirect(workHref(result.work.direction, slug));

  return (
    <>
      <PreviewBanner branch={result.branch} />
      <CaseView work={result.work} others={result.others} tagNames={await getTagNames("uk")} lang="uk" underHeader={false} />
    </>
  );
}
