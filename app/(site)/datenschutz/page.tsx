import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { DatenschutzDe, DatenschutzUk } from "@/src/components/sections/Datenschutz";

export const metadata: Metadata = pageMetadata({
  title: "Datenschutz – Вікторія Островська",
  description:
    "Політика конфіденційності сайту-портфоліо Вікторії Островської: які дані обробляє сайт і які ви маєте права. Українською та німецькою.",
});

/** Політика конфіденційності: спершу українська версія, під нею німецька. Опис — docs/legal.md. Шапка й футер — в app/layout.tsx. */
export default function DatenschutzPage() {
  return (
    <main className="flex-1">
      <DatenschutzUk />
      <DatenschutzDe />
    </main>
  );
}
