import type { Metadata } from "next";
import { DatenschutzDe, DatenschutzUk } from "@/src/components/sections/Datenschutz";

export const metadata: Metadata = {
  title: "Datenschutz — Вікторія Островська",
};

/** Політика конфіденційності: спершу українська версія, під нею німецька. Опис — docs/legal.md. Шапка й футер — в app/layout.tsx. */
export default function DatenschutzPage() {
  return (
    <main className="flex-1">
      <DatenschutzUk />
      <DatenschutzDe />
    </main>
  );
}
