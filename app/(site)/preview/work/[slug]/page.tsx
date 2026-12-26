import type { Metadata } from "next";
import { Button } from "@/components/Button/Button";
import { getPreviewWork } from "@/lib/preview";
import { uiText } from "@/lib/ui-text";
import stickerOhno from "@/src/assets/fox-sticker-ohno.png";
import { CaseView } from "@/src/components/sections/CaseView";
import { ExitPreview, PreviewBanner } from "@/src/components/sections/PreviewBanner";
import { StatusPage } from "@/src/components/sections/StatusPage";

export const metadata: Metadata = {
  title: uiText.preview.title,
  robots: { index: false, follow: false },
};

/** Уся сторінка залежить від входу, тож готової частини в неї немає. */
export const instant = false;

/**
 * Превʼю кейсу з GitHub (docs/work.md, «Превʼю»). У режимі превʼю сюди веде адреса /work/<slug>:
 * правило з cookie в next.config.ts. Доступ перевіряється тут, на кожен запит.
 */
export default async function PreviewPage({ params }: PageProps<"/preview/work/[slug]">) {
  const result = await getPreviewWork((await params).slug);

  if (result.problem) {
    const { title, text } = uiText.preview.problems[result.problem];
    return (
      <StatusPage
        sticker={stickerOhno}
        stickerAlt={uiText.preview.stickerAlt}
        bubble={uiText.preview.bubble}
        title={title}
        text={text}
        actions={
          <>
            <Button size="lg" href="/keystatic">
              {uiText.preview.openAdmin}
            </Button>
            <ExitPreview size="lg" className="w-full" />
          </>
        }
      />
    );
  }

  return (
    <>
      <PreviewBanner branch={result.branch} />
      <CaseView work={result.work} others={result.others} underHeader={false} />
    </>
  );
}
