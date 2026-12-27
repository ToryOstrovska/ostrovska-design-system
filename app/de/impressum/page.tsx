import { legalMetadata } from "@/lib/legal";
import { ImpressumDe } from "@/src/components/sections/Impressum";

export const metadata = legalMetadata("impressum", "de");

export default function ImpressumPage() {
  return <ImpressumDe />;
}
