import { useEffect, useRef, useState } from "react";
import { useDialog } from "@/components/FullscreenView/useDialog";
import { useLang, useText } from "@/i18n/client";
import { quoted } from "@/lib/typography";
import { ReviewDialog } from "./ReviewDialog";
import "./Reviews.css";

/** Відгук для картки: готує `getReviews` (lib/reviews.ts). */
export interface ReviewCardData {
  id: string;
  name: string;
  position: string;
  /** «Клієнт», «Колега» або свій текст автора; окремий рядок під імʼям. */
  relation: string;
  /** Головна думка, без лапок: їх і крапку після них додає `quoted`. */
  headline: string;
  /** Абзаци «Решти відгуку»; порожньо – решти немає. */
  rest: string[];
  source: string;
  /** «грудень 2026» */
  date: string;
  /** «переклад з англійської»; немає – оригінал мовою сторінки. */
  translation?: string;
}

export interface ReviewCardProps {
  review: ReviewCardData;
  /** Чи є що показувати: думку чи посаду обрізано або є «Решта відгуку». */
  expandable: boolean;
  /** Місце під кнопку є в усіх картках, якщо вона потрібна хоч одній. */
  reserveToggle: boolean;
  /** Те саме для рядка «переклад з …»: джерело й дата в усіх картках на одному рівні. */
  reserveTranslation: boolean;
  /** Чи обрізано головну думку або посаду на цій ширині. */
  onClampChange: (id: string, clamped: boolean) => void;
}

/**
 * Картка відгуку. Головна думка займає стільки рядків, скільки є, але не більше чотирьох: довша обрізається; посада – не більше трьох. «Показати повністю», єдина дія в картці, відкриває вікно з усім текстом (ReviewDialog).
 * Рядки картки – спільні для всієї стрічки (subgrid, `.reviews-strip`): імена, звʼязок і джерело на одному рівні в усіх картках.
 * Кнопка притиснута до низу верхньої частини, над лінією: теж на одному рівні, хоч думки різної довжини.
 * Повний текст завжди є в HTML: решту ховає лише CSS на екрані (Reviews.css), тож без JavaScript і на папері видно все.
 */
export function ReviewCard({
  review,
  expandable,
  reserveToggle,
  reserveTranslation,
  onClampChange,
}: ReviewCardProps) {
  const { id, name, position, relation, headline, rest, source, date, translation } = review;
  const text = useText("home").reviews;
  const lang = useLang();
  const dialog = useDialog();
  const { open, show, openerRef } = dialog;
  const [opens, setOpens] = useState(0);
  const headlineRef = useRef<HTMLParagraphElement>(null);
  const positionRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const elements = [headlineRef.current, positionRef.current].filter((element) => element !== null);
    // Під відкритим вікном не міряємо: телефон повернули, думка вмістилася – і кнопка, на яку повертається фокус, зникла б.
    if (open) return;
    const measure = () => onClampChange(id, elements.some((element) => element.scrollHeight > element.clientHeight + 1));
    measure();
    const observer = new ResizeObserver(measure);
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [id, headline, position, open, onClampChange]);

  // Смуга прокрутки сторінки зникає під вікном і повертається: на мить стрічка ширша, і біля правого краю її зсуває на ці пікселі.
  useEffect(() => {
    const strip = openerRef.current?.closest("ul");
    if (!open || !strip) return;
    const { scrollLeft: left, clientWidth } = strip;
    return () => {
      // Телефон повернули – місце вже інше, його тримає scroll-snap.
      if (strip.clientWidth === clientWidth) strip.scrollTo({ left, behavior: "instant" });
    };
  }, [open, openerRef]);

  return (
    <>
      <figure className="row-span-5 grid grid-cols-1 grid-rows-subgrid rounded-card border border-line bg-surface p-6">
        <div className="flex flex-col">
          <blockquote className="flex flex-col gap-3">
            <p ref={headlineRef} className="review-headline text-body font-semibold text-ink wrap-break-word">
              {quoted(headline, lang)}
            </p>
            {rest.length > 0 && (
              <div className="review-rest flex flex-col gap-2 text-small text-ink-muted wrap-break-word">
                {rest.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            )}
          </blockquote>

          {reserveToggle && (
            <div ref={openerRef} className="review-toggle mt-auto flex min-h-11 items-center">
              {expandable && (
                <button
                  type="button"
                  aria-haspopup="dialog"
                  onClick={() => {
                    setOpens(opens + 1);
                    show();
                  }}
                  className="min-h-11 cursor-pointer text-small font-semibold text-ink underline decoration-1 underline-offset-4 underline-fade hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  {text.expand}
                  <span className="sr-only">{text.expandHint(name)}</span>
                </button>
              )}
            </div>
          )}
        </div>

        <figcaption className={`${reserveToggle ? "mt-2" : "mt-4"} row-span-4 grid grid-cols-1 grid-rows-subgrid border-t border-line pt-4`}>
          <span className="text-body font-semibold text-ink">{name}</span>
          <span className="mt-1 text-small font-semibold text-ink wrap-break-word">{relation}</span>
          <span ref={positionRef} className="review-position mt-2 self-start text-small text-ink-muted wrap-break-word">
            {position}
          </span>
          {/* Останній спільний рядок сітки: посади різної довжини не збивають джерело з рівня. */}
          <span className="flex flex-col pt-4 text-caption text-ink-muted">
            <span>{`${source}\u00a0· ${date}`}</span>
            {reserveTranslation && <span className="min-h-4">{translation}</span>}
          </span>
        </figcaption>
      </figure>
      <ReviewDialog review={review} dialog={dialog} opens={opens} />
    </>
  );
}
