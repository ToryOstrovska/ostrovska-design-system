import bubbleTail from "@/assets/bubble-tail.svg";

export interface SpeechBubbleProps {
  /** Текст; `\n` — новий рядок. */
  children: string;
  /** Місце бульбашки на сторінці. */
  className?: string;
  /** Додаткові класи на тіло бульбашки (напр. менший текст на певній ширині). */
  bodyClassName?: string;
}

/**
 * Заокруглена бульбашка з хвостиком: hero («Привіт»), форма на /contact і службові сторінки (`StatusPage`).
 * Завжди світла, як у макеті: data-theme="light" — світлий острівець із globals.css.
 * Не ловить кліки: у hero вона перекриває поляроїд, який перевертається кліком.
 */
export function SpeechBubble({ children, className = "", bodyClassName = "" }: SpeechBubbleProps) {
  return (
    <div data-theme="light" className={`pointer-events-none flex flex-col items-start ${className}`}>
      <p
        className={`rounded-card border-2 border-ink bg-surface px-4 py-3 text-left font-hand text-hand whitespace-pre text-ink ${bodyClassName}`}
      >
        {children}
      </p>
      {/* viewBox починається з y=10, а overflow="visible" дає смужці y 8–10 намалюватись
          над SVG, поверх нижньої межі бульбашки: перекриття без відʼємного відступу. */}
      <svg viewBox="0 10 60 24" width="60" height="24" overflow="visible" aria-hidden="true" className="block fill-surface text-ink">
        <use href={`${bubbleTail.src}#tail`} />
      </svg>
    </div>
  );
}
