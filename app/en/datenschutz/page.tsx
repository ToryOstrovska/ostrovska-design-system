import { legalMetadata } from "@/lib/legal";
import { DatenschutzEn } from "@/src/components/sections/Datenschutz";

export const metadata = legalMetadata("datenschutz", "en");

export default function DatenschutzPage() {
  return <DatenschutzEn />;
}
