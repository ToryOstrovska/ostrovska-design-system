import { RootDocument } from "../RootDocument";
import { SiteShell } from "../SiteShell";

export { rootMetadata as metadata } from "../RootDocument";

/** Українські сторінки: адреси без префікса. */
export default function UkrainianLayout({ children }: { children: React.ReactNode }) {
  return (
    <RootDocument lang="uk">
      <SiteShell lang="uk">{children}</SiteShell>
    </RootDocument>
  );
}
