import { LinkCard } from "@/components/LinkCard/LinkCard";
import { getText } from "@/i18n/server";
import type { Lang } from "@/lib/i18n";

export interface CaseLinksProps {
  prototypeUrl?: string | null;
  behanceUrl?: string | null;
  lang: Lang;
}

const isFigma = (url: string) => /^https:\/\/([\w-]+\.)*figma\.(com|site)(\/|$)/.test(url);

/** Кнопки-картки в кінці кейсу. Порожнє посилання — картки немає; немає обох — немає й блока. */
export function CaseLinks({ prototypeUrl, behanceUrl, lang }: CaseLinksProps) {
  if (!prototypeUrl && !behanceUrl) return null;
  const text = getText(lang, "work").links;

  return (
    <div className="grid gap-3 md:auto-cols-fr md:grid-flow-col md:gap-5">
      {prototypeUrl && (
        <LinkCard
          title={text.prototype}
          note={isFigma(prototypeUrl) ? text.prototypeFigma : text.prototypeOther}
          href={prototypeUrl}
        />
      )}
      {behanceUrl && (
        <LinkCard title={text.behance} note={text.behanceNote} href={behanceUrl} variant="secondary" />
      )}
    </div>
  );
}
