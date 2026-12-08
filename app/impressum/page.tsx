import type { Metadata } from "next";
import { ImpressumDe, ImpressumUk } from "@/src/components/sections/Impressum";

export const metadata: Metadata = {
  title: "Impressum — Вікторія Островська",
};

/** Impressum (§ 5 DDG): спершу німецька версія, під нею українська. Опис — docs/legal.md. Шапка й футер — в app/layout.tsx. */
export default function ImpressumPage() {
  return (
    <main className="flex-1">
      <ImpressumDe />
      <ImpressumUk />
    </main>
  );
}
