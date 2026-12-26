import iconArrow from "@/assets/icon-arrow-up-right.svg";
import "@/components/Button/Arrow.css";
import { NewTabHint } from "@/components/SocialLinks/SocialLinks";

export interface LinkCardProps {
  /** Що відкриється: «Відкрити прототип». */
  title: string;
  /** Де це і що там: «Figma · можна поклацати». */
  note: string;
  /** Адреса іншого сайту. Відкривається в новій вкладці. */
  href: string;
  /** `primary` — заливка `action`, `secondary` — `surface` з межею. */
  variant?: "primary" | "secondary";
}

const variants = {
  primary: { card: "border-action bg-action text-canvas hover:bg-action/85", note: "" },
  secondary: { card: "border-ink bg-surface text-ink hover:bg-ink/5", note: "text-ink-muted" },
};

/** Велика кнопка-картка: посилання на інший сайт із назвою, поясненням і стрілкою ↗. */
export function LinkCard({ title, note, href, variant = "primary" }: LinkCardProps) {
  const style = variants[variant];

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={
        "flex items-center gap-4 rounded-field border p-4 transition-press md:p-6 " +
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent " +
        style.card
      }
    >
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="text-lead font-semibold">{title}</span>
        <span className={`text-body ${style.note}`.trim()}>{note}</span>
        <NewTabHint />
      </span>
      {/* Поля іконки обрізано (viewBox), щоб стрілка в 20 px була помітна поруч із великим текстом. */}
      <svg viewBox="3 3 10 10" className="arrow-nudge size-5 shrink-0" aria-hidden="true">
        <use href={`${iconArrow.src}#icon`} />
      </svg>
    </a>
  );
}
