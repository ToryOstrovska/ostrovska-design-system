import { Button } from "@/components/Button/Button";
import { uiText } from "@/lib/ui-text";
import { pageContainer, pageGutters } from "./layout";

/** Кнопка «Вийти з превʼю»: звичайна форма, працює і без JavaScript. */
export function ExitPreview({ size, className }: { size?: "md" | "lg"; className?: string }) {
  return (
    <form method="post" action="/preview/end" className="shrink-0">
      <Button type="submit" variant="secondary" size={size} className={className}>
        {uiText.preview.exit}
      </Button>
    </form>
  );
}

/** Плашка вгорі кейсу в режимі превʼю (docs/work.md, «Превʼю»). */
export function PreviewBanner({ branch }: { branch: string }) {
  return (
    <aside aria-label={uiText.preview.title} className={`border-y-2 border-accent bg-surface py-4 ${pageGutters}`}>
      <div className={`${pageContainer} flex flex-col items-start gap-3 md:flex-row md:items-center md:justify-between md:gap-6`}>
        <div className="flex min-w-0 flex-col gap-2">
          <p className="text-lead font-semibold text-accent">{uiText.preview.title}</p>
          <p className="text-small wrap-anywhere text-ink-muted">{uiText.preview.note(branch)}</p>
        </div>
        <ExitPreview />
      </div>
    </aside>
  );
}
