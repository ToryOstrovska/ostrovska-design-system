import type { ReactNode } from "react";

/** Кілець: 5 на телефоні, 10 з `md`, 13 з `lg`, 18 з `xl`. Однакову відстань дає `justify-around`. */
const ringVisibility = (index: number) => {
  if (index < 5) return "";
  if (index < 10) return "hidden md:block";
  if (index < 13) return "hidden lg:block";
  return "hidden xl:block";
};

export interface SketchbookSheetProps {
  children: ReactNode;
  /** Класи на вміст аркуша: внутрішні відступи й розкладка. */
  className?: string;
}

/**
 * Аркуш скетчбука: тло `canvas`, рамка `ink` і кільця вздовж верхнього краю (декор, `aria-hidden`).
 * Кільця на 16 px виступають над аркушем: лишай зверху щонайменше 24 px.
 */
export function SketchbookSheet({ children, className = "" }: SketchbookSheetProps) {
  return (
    <div className="relative rounded-card border border-ink bg-canvas text-ink">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-4 flex justify-around xl:px-4">
        {Array.from({ length: 18 }, (_, index) => (
          <span key={index} className={`relative h-12 w-4 ${ringVisibility(index)}`}>
            <span className="absolute bottom-0.5 left-0 size-4 rounded-control bg-line" />
            <span className="absolute top-0 left-1/2 h-9.5 w-1.5 -translate-x-1/2 rounded-control bg-ink" />
          </span>
        ))}
      </div>
      <div className={className}>{children}</div>
    </div>
  );
}
