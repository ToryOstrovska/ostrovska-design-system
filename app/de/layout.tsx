import { RootDocument } from "../RootDocument";
import { SiteShell } from "../SiteShell";

export { rootMetadata as metadata } from "../RootDocument";

/** Німецькі сторінки, `/de/…`. Шапка й футер українські, доки немає їхнього перекладу. */
export default function GermanLayout({ children }: { children: React.ReactNode }) {
  return (
    <RootDocument lang="de">
      <SiteShell lang="uk">{children}</SiteShell>
    </RootDocument>
  );
}
