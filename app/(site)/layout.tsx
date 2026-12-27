import { RootDocument } from "../RootDocument";
import { UkTexts } from "@/i18n/uk/provider";
import { SiteShell } from "../SiteShell";

export { rootMetadata as metadata } from "../RootDocument";

/** Українські сторінки: адреси без префікса. */
export default function UkrainianLayout({ children }: { children: React.ReactNode }) {
  return (
    <RootDocument lang="uk">
      <SiteShell Texts={UkTexts}>{children}</SiteShell>
    </RootDocument>
  );
}
