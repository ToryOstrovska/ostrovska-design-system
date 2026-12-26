import { LinkCard } from "@/components/LinkCard/LinkCard";
import { uiText } from "@/lib/ui-text";

export interface CaseLinksProps {
  prototypeUrl?: string | null;
  behanceUrl?: string | null;
}

const isFigma = (url: string) => /^https:\/\/([\w-]+\.)*figma\.(com|site)(\/|$)/.test(url);

/** Кнопки-картки в кінці кейсу. Порожнє посилання — картки немає; немає обох — немає й блока. */
export function CaseLinks({ prototypeUrl, behanceUrl }: CaseLinksProps) {
  if (!prototypeUrl && !behanceUrl) return null;

  return (
    <div data-reveal="card" className="grid gap-3 md:auto-cols-fr md:grid-flow-col md:gap-5">
      {prototypeUrl && (
        <LinkCard
          title={uiText.links.prototype}
          note={isFigma(prototypeUrl) ? uiText.links.prototypeFigma : uiText.links.prototypeOther}
          href={prototypeUrl}
        />
      )}
      {behanceUrl && (
        <LinkCard title={uiText.links.behance} note={uiText.links.behanceNote} href={behanceUrl} variant="secondary" />
      )}
    </div>
  );
}
