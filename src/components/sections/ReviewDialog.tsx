import { useEffect, useRef, useState } from "react";
import closeIcon from "@/assets/icon-close.svg";
import type { useDialog } from "@/components/FullscreenView/useDialog";
import { useLang, useText } from "@/i18n/client";
import { quoted } from "@/lib/typography";
import type { ReviewCardData } from "./ReviewCard";
import "./ReviewDialog.css";

export interface ReviewDialogProps {
  review: ReviewCardData;
  /** Стан вікна: `useDialog` у картці, там і кнопка, що відкриває. */
  dialog: ReturnType<typeof useDialog>;
  /** Скільки разів відкривали. 0 – вмісту немає, тож текст у HTML сторінки не повторюється; нове число – читання з початку. */
  opens: number;
}

/**
 * Вікно з повним відгуком. До `md` – на весь екран, далі – по центру, до 85 % висоти екрана.
 * Імʼя, звʼязок, повна посада і хрестик стоять на місці, гортається лише текст.
 */
export function ReviewDialog({ review, dialog, opens }: ReviewDialogProps) {
  const { dialogRef, contentRef, dialogProps, close } = dialog;
  const { name, position, relation } = review;
  const { close: closeLabel } = useText("common");
  const text = useText("home").reviews;

  return (
    <dialog
      ref={dialogRef}
      aria-label={text.dialogLabel(name)}
      {...dialogProps}
      // open:flex, а не flex: інакше закрите вікно стало б видимим.
      className="review-dialog fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none flex-col overflow-hidden bg-surface p-0 text-ink open:flex md:m-auto md:h-fit md:w-176 md:rounded-card backdrop:overflow-hidden backdrop:overscroll-contain backdrop:bg-scrim/45 theme-dark:backdrop:bg-scrim/60"
    >
      {/* Вміст лишається й після закриття: інакше вікно зникало б порожнім. */}
      {opens > 0 && (
        <div ref={contentRef} className="flex min-h-0 flex-1 flex-col">
          <div className="flex shrink-0 items-start justify-between gap-4 border-b border-line py-4 pr-4 pl-4 md:pl-8">
            <div className="flex min-w-0 flex-col wrap-break-word">
              <h2 className="text-body font-semibold">{name}</h2>
              <p className="mt-1 text-small font-semibold">{relation}</p>
              <p className="mt-2 text-small text-ink-muted">{position}</p>
            </div>
            <button
              type="button"
              aria-label={closeLabel}
              onClick={close}
              className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-field border-2 border-ink transition-fade hover:bg-ink/5 active:bg-ink/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <svg viewBox="0 0 20 20" aria-hidden="true" className="size-5">
                <use href={`${closeIcon.src}#icon`} />
              </svg>
            </button>
          </div>
          <ReviewText key={opens} review={review} />
        </div>
      )}
    </dialog>
  );
}

/** Текст, що гортається. У порядку Tab він лише тоді, коли не вміщується: стрілки й пробіл гортають його з клавіатури. */
function ReviewText({ review }: { review: ReviewCardData }) {
  const { headline, rest, source, date, translation } = review;
  const text = useText("home").reviews;
  const lang = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const [scrollable, setScrollable] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new ResizeObserver(() => setScrollable(element.scrollHeight > element.clientHeight));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      role="region"
      aria-label={text.textLabel}
      tabIndex={scrollable ? 0 : undefined}
      // Контур фокусу – всередину: область торкається країв вікна.
      className="flex min-h-0 flex-col gap-6 overflow-y-auto overscroll-contain rounded-b-card px-4 py-6 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent md:px-8"
    >
      <blockquote className="flex flex-col gap-4 text-body wrap-break-word">
        <p className="font-semibold">{quoted(headline, lang)}</p>
        {rest.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </blockquote>
      <p className="flex flex-col text-caption text-ink-muted">
        <span>{`${source}\u00a0· ${date}`}</span>
        {translation && <span>{translation}</span>}
      </p>
    </div>
  );
}
