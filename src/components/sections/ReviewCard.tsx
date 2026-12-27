import { useEffect, useId, useRef } from "react";
import iconArrow from "@/assets/icon-arrow-up-right.svg";
import "@/components/Button/Arrow.css";
import { Icon, NewTabHint } from "@/components/SocialLinks/SocialLinks";
import { quoted } from "@/lib/typography";
import { uiText } from "@/lib/ui-text";
import "./Reviews.css";

/** Відгук для картки: готує `getReviews` (lib/reviews.ts). */
export interface ReviewCardData {
  id: string;
  name: string;
  position: string;
  /** «клієнт», «колега» або свій текст автора. */
  relation: string;
  /** Головна думка, без лапок: їх і крапку після них додає `quoted`. */
  headline: string;
  /** Абзаци «Решти відгуку»; порожньо – решти немає. */
  rest: string[];
  source: string;
  sourceUrl?: string;
  /** «грудень 2026» */
  date: string;
  /** «переклад з англійської»; немає – оригінал українською. */
  translation?: string;
}

export interface ReviewCardProps {
  review: ReviewCardData;
  expanded: boolean;
  /** Чи є що показувати: думку обрізано або є «Решта відгуку». */
  expandable: boolean;
  /** Місце під кнопку є в усіх картках, якщо вона потрібна хоч одній: тоді імена стоять на одному рівні. */
  reserveToggle: boolean;
  onToggle: () => void;
  /** Чи обрізано головну думку на цій ширині. */
  onClampChange: (id: string, clamped: boolean) => void;
}

/**
 * Картка відгуку. Головна думка займає рівно чотири рядки, довша обрізається; решту відкриває «Показати повністю».
 * Повний текст завжди є в HTML: згорнутий його ховає лише CSS на екрані (Reviews.css), тож без JavaScript і на папері видно все.
 */
export function ReviewCard({ review, expanded, expandable, reserveToggle, onToggle, onClampChange }: ReviewCardProps) {
  const { id, name, position, relation, headline, rest, source, sourceUrl, date, translation } = review;
  const textId = useId();
  const headlineRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const element = headlineRef.current;
    // У розгорнутій картці обрізання немає: міряти нічого, кнопка «Згорнути» лишається.
    if (!element || expanded) return;
    const measure = () => onClampChange(id, element.scrollHeight > element.clientHeight + 1);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [id, headline, expanded, onClampChange]);

  return (
    <figure className="flex w-full flex-col rounded-card border border-line bg-surface p-6">
      <blockquote id={textId} className="flex flex-col gap-3">
        <p
          ref={headlineRef}
          data-clamped={expanded ? undefined : ""}
          className="review-headline min-h-24 text-body font-semibold text-ink wrap-break-word"
        >
          {quoted(headline)}
        </p>
        {rest.length > 0 && (
          <div
            data-closed={expanded ? undefined : ""}
            className="review-rest flex flex-col gap-2 text-small text-ink-muted wrap-break-word"
          >
            {rest.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        )}
      </blockquote>

      {reserveToggle && (
        <div className="review-toggle flex min-h-11 items-center">
          {expandable && (
            <button
              type="button"
              aria-expanded={expanded}
              aria-controls={textId}
              onClick={onToggle}
              className="min-h-11 cursor-pointer text-small font-semibold text-ink underline decoration-1 underline-offset-4 underline-fade hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {expanded ? uiText.reviews.collapse : uiText.reviews.expand}
              <span className="sr-only">{uiText.reviews.toggleHint(name)}</span>
            </button>
          )}
        </div>
      )}

      <figcaption className={`${reserveToggle ? "mt-2" : "mt-4"} flex flex-1 flex-col gap-2 border-t border-line pt-4`}>
        <span className="text-body font-semibold text-ink">{name}</span>
        <span className="text-small text-ink-muted">
          {`${position}\u00a0· ${relation}`}
        </span>
        {/* Джерело й дата – біля низу: посади різної довжини не збивають їх із рівня. */}
        <span className="mt-auto flex flex-wrap items-center gap-x-4 text-small text-ink-muted">
          {sourceUrl ? (
            <a
              href={sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-6 items-center gap-2 text-ink underline decoration-1 underline-offset-4 underline-fade hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {source}
              <Icon src={iconArrow.src} size={16} className="arrow-nudge" />
              <NewTabHint />
            </a>
          ) : (
            <span className="inline-flex min-h-6 items-center">{source}</span>
          )}
          <span>{date}</span>
          {translation && <span>{translation}</span>}
        </span>
      </figcaption>
    </figure>
  );
}
