import { legalMetadata } from "@/lib/legal";
import { DatenschutzUk } from "@/src/components/sections/Datenschutz";

export const metadata = legalMetadata("datenschutz", "uk");

export default function DatenschutzPage() {
  return <DatenschutzUk />;
}
