import { en } from "@/i18n/en";
import { EnTexts } from "@/i18n/en/provider";
import { UkTexts } from "@/i18n/uk/provider";
import { RootDocument } from "../RootDocument";
import { SiteShell } from "../SiteShell";

export { rootMetadata as metadata } from "../RootDocument";

/** Англійські сторінки, `/en/…`. Шапка й футер українські, доки немає їхнього перекладу (`common`). Коли він зʼявиться, прибери гілку з `UkTexts`: браузеру не треба другого словника. */
export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return (
    <RootDocument lang="en">
      {en.common ? <SiteShell Texts={EnTexts}>{children}</SiteShell> : <SiteShell Texts={UkTexts} lang="uk">{children}</SiteShell>}
    </RootDocument>
  );
}
