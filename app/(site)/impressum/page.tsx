import { legalMetadata } from "@/lib/legal";
import { ImpressumUk } from "@/src/components/sections/Impressum";

export const metadata = legalMetadata("impressum", "uk");

export default function ImpressumPage() {
  return <ImpressumUk />;
}
