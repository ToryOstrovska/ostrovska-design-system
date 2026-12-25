import { LinkCard } from "@/components/LinkCard/LinkCard";

export interface CaseLinksProps {
  prototypeUrl?: string | null;
  behanceUrl?: string | null;
}

const isFigma = (url: string) => /^https:\/\/([\w-]+\.)*figma\.(com|site)(\/|$)/.test(url);

/** Кнопки-картки в кінці кейсу. Порожнє посилання — картки немає; немає обох — немає й блока. */
export function CaseLinks({ prototypeUrl, behanceUrl }: CaseLinksProps) {
  if (!prototypeUrl && !behanceUrl) return null;

  return (
    <div className="grid gap-3 md:auto-cols-fr md:grid-flow-col md:gap-5">
      {prototypeUrl && (
        <LinkCard
          title="Відкрити прототип"
          note={isFigma(prototypeUrl) ? "Figma · можна поклацати" : "Можна поклацати"}
          href={prototypeUrl}
        />
      )}
      {behanceUrl && (
        <LinkCard title="Повний кейс" note="Behance · усі екрани" href={behanceUrl} variant="secondary" />
      )}
    </div>
  );
}
