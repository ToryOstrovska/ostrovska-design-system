export interface InfoCardProps {
  /** Номер пункту, наприклад `01`: над заголовком, акцентним кольором. Без значення рядка немає. */
  number?: string;
  /** Заголовок картки. */
  title: string;
  /** Текст: одне-два речення. Не обрізається. */
  text: string;
  /** Рівень заголовка. `3` — якщо над картками є заголовок секції `h2`. За замовчуванням `3`. */
  headingLevel?: 2 | 3;
  /** Додаткові класи на `<article>` (наприклад, висота в сітці сторінки). */
  className?: string;
}

/**
 * Інформаційна картка: номер (якщо є), заголовок і текст. Не клікабельна, тож без hover і focus.
 * Для переліків на зразок «З чим допомагаю» і «Як я працюю».
 * Фон `canvas` — картка стоїть на секції з фоном `surface`.
 */
export function InfoCard({ number, title, text, headingLevel = 3, className }: InfoCardProps) {
  const Heading = headingLevel === 2 ? "h2" : "h3";

  return (
    <article
      className={["flex flex-col gap-3 rounded-card bg-canvas p-6", className].filter(Boolean).join(" ")}
    >
      {number && <p className="text-small font-semibold text-accent">{number}</p>}
      <Heading className="text-body font-semibold text-ink">{title}</Heading>
      <p className="text-body text-pretty text-ink-muted">{text}</p>
    </article>
  );
}
