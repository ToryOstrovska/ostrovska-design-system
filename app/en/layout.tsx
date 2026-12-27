import { RootDocument } from "../RootDocument";
import { SiteShell } from "../SiteShell";

export { rootMetadata as metadata } from "../RootDocument";

/** Англійські сторінки, `/en/…`. Шапка й футер українські, доки немає їхнього перекладу. */
export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return (
    <RootDocument lang="en">
      <SiteShell lang="uk">{children}</SiteShell>
    </RootDocument>
  );
}
