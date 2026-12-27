import { de } from "@/i18n/de";
import { DeTexts } from "@/i18n/de/provider";
import { UkTexts } from "@/i18n/uk/provider";
import { RootDocument } from "../RootDocument";
import { SiteShell } from "../SiteShell";

export { rootMetadata as metadata } from "../RootDocument";

/** Німецькі сторінки, `/de/…`. Шапка й футер українські, доки немає їхнього перекладу (`common`). Коли він зʼявиться, прибери гілку з `UkTexts`: браузеру не треба другого словника. */
export default function GermanLayout({ children }: { children: React.ReactNode }) {
  return (
    <RootDocument lang="de">
      {de.common ? <SiteShell Texts={DeTexts}>{children}</SiteShell> : <SiteShell Texts={UkTexts} lang="uk">{children}</SiteShell>}
    </RootDocument>
  );
}
