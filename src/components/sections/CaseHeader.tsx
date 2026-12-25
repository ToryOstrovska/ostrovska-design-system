import Image from "next/image";

export interface CaseHeaderProps {
  title: string;
  /** Рядок над назвою: «Кейс · Концепція сайту · 2026». */
  kicker: string;
  summary: string;
  /** Роль, Команда, Платформа, Період, Статус. Порожні поля сторінка сюди не передає. */
  facts: { label: string; value: string }[];
  cover: string;
  coverAlt: string;
  /** Клас підкладки обкладинки: `bg-tint-blue`, `bg-tint-green` або `bg-tint-cream`. */
  tint: string;
}

/** Шапка кейсу: хлібні крихти, назва, опис, поля проєкту й обкладинка на підкладці. */
export function CaseHeader({ title, kicker, summary, facts, cover, coverAlt, tint }: CaseHeaderProps) {
  return (
    <header className="flex flex-col gap-6 md:gap-8">
      <nav aria-label="Хлібні крихти">
        <ol className="flex flex-wrap gap-2 text-small text-ink-muted">
          {/* Текст, а не посилання: сторінки /work (список кейсів) ще немає. */}
          <li>Роботи</li>
          <li aria-hidden="true">/</li>
          <li aria-current="page">{title}</li>
        </ol>
      </nav>

      <div className="flex flex-col gap-4">
        <p className="text-small font-semibold text-accent">{kicker}</p>
        <h1 className="font-display text-title-sm text-balance wrap-break-word xl:text-title">{title}</h1>
        <p className="max-w-205 text-body md:text-lead">{summary}</p>
      </div>

      <dl className="grid border-t border-line pt-3 md:grid-cols-3 md:gap-x-4 md:gap-y-6 md:pt-5 lg:grid-cols-5 xl:gap-x-6">
        {facts.map(({ label, value }) => (
          <div
            key={label}
            className="flex justify-between gap-3 border-b border-line py-2 last:border-b-0 md:flex-col md:justify-start md:gap-1.5 md:border-b-0 md:py-0"
          >
            <dt className="shrink-0 text-body text-ink-muted md:text-small">{label}</dt>
            <dd className="min-w-0 text-right text-body font-semibold md:text-left">{value}</dd>
          </div>
        ))}
      </dl>

      {/* object-contain: обкладинку видно цілою, довкола — підкладка. */}
      <div className={`rounded-field p-3 md:p-8 xl:p-12 ${tint}`}>
        <div className="relative aspect-cover">
          <Image
            src={cover}
            alt={coverAlt}
            fill
            preload
            sizes="(min-width: 1440px) 1054px, 90vw"
            className="object-contain"
          />
        </div>
      </div>
    </header>
  );
}
