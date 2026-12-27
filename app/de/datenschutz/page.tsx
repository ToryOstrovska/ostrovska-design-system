import { legalMetadata } from "@/lib/legal";
import { DatenschutzDe } from "@/src/components/sections/Datenschutz";

export const metadata = legalMetadata("datenschutz", "de");

export default function DatenschutzPage() {
  return <DatenschutzDe />;
}
