import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ImpressumDe, ImpressumUk } from "@/src/components/sections/Impressum";

export const metadata: Metadata = pageMetadata({
  title: "Impressum – Вікторія Островська",
  description:
    "Impressum сайту-портфоліо Вікторії Островської: дані власниці сайту за § 5 DDG, німецькою та українською.",
});

/** Impressum (§ 5 DDG): спершу німецька версія, під нею українська. Опис — docs/legal.md. Шапка й футер — в app/layout.tsx. */
export default function ImpressumPage() {
  return (
    <main className="flex-1">
      <ImpressumDe />
      <ImpressumUk />
    </main>
  );
}
