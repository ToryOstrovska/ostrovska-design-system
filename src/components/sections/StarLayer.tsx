import starPixel from "@/assets/star-pixel.svg";

/**
 * Шар декоративних піксельних зірок (hero, /about, 404 і /play; правило — docs/layout.md, «Зірочки»). Кожен елемент `items` — класи однієї зірки:
 * позиція, розмір (S 6 / M 12 / L 15 px) і колір (`text-decor-star-1`…`4`, без прозорості).
 * Лише в темній темі: у світлій на тлі сама клітинка.
 * Шар `aria-hidden` і не ловить кліки.
 */
export function StarLayer({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none invisible absolute inset-0 theme-dark:visible ${className}`}>
      {items.map((item) => (
        <svg key={item} viewBox="0 0 3 3" className={`absolute fill-current ${item}`}>
          <use href={`${starPixel.src}#star`} />
        </svg>
      ))}
    </div>
  );
}
