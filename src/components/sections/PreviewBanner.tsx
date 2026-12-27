import { Button } from "@/components/Button/Button";
import { previewText } from "@/lib/preview-text";
import { pageContainer, pageGutters } from "./layout";

/** Кнопка «Вийти з превʼю»: звичайна форма, працює і без JavaScript. */
export function ExitPreview({ size, className }: { size?: "md" | "lg"; className?: string }) {
  return (
    <form method="post" action="/preview/end" className="shrink-0">
      <Button type="submit" variant="secondary" size={size} className={className}>
        {previewText.exit}
      </Button>
    </form>
  );
}

/** Плашка вгорі кейсу в режимі превʼю (docs/work.md, «Превʼю»). */
export function PreviewBanner({ branch }: { branch: string }) {
  return (
    <aside lang="uk" aria-label={previewText.title} className={`border-y-2 border-accent bg-surface py-4 ${pageGutters}`}>
      <div className={`${pageContainer} flex flex-col items-start gap-3 md:flex-row md:items-center md:justify-between md:gap-6`}>
        <div className="flex min-w-0 flex-col gap-2">
          <p className="text-lead font-semibold text-accent">{previewText.title}</p>
          <p className="text-small wrap-anywhere text-ink-muted">{previewText.note(branch)}</p>
        </div>
        <ExitPreview />
      </div>
    </aside>
  );
}
