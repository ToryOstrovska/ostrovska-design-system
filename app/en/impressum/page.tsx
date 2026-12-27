import { legalMetadata } from "@/lib/legal";
import { ImpressumEn } from "@/src/components/sections/Impressum";

export const metadata = legalMetadata("impressum", "en");

export default function ImpressumPage() {
  return <ImpressumEn />;
}
