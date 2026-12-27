import { getText } from "@/i18n/server";
import { defaultLang, type Lang } from "@/lib/i18n";
import { OtherWorkDeck, type OtherWorkItem } from "./OtherWorkDeck";

export type { OtherWorkItem };

/**
 * «Інші роботи» в кінці кейсу, починаючи з наступного (docs/work.md, «Кінець сторінки»): один блок-автомат,
 * кейси в ньому гортаються по одному (`OtherWorkDeck`). Немає інших кейсів — немає блоку.
 */
export function OtherWork({ items, lang = defaultLang }: { items: OtherWorkItem[]; lang?: Lang }) {
  if (items.length === 0) return null;

  return (
    <aside aria-labelledby="other-work-title" data-line="top" className="flex flex-col gap-6 border-t border-line pt-8 md:gap-8 md:pt-12">
      <h2 id="other-work-title" data-reveal="title" className="font-hand text-heading font-bold">
        {getText(lang, "work").case.otherWork}
      </h2>
      <OtherWorkDeck items={items} labelledBy="other-work-title" />
    </aside>
  );
}
