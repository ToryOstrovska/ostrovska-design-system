import { textPageMetadata } from "@/lib/page-meta";
import { ContactPage } from "@/src/components/pages/ContactPage";

export const generateMetadata = () => textPageMetadata("uk", "/contact", "contact");

export default function Page() {
  return <ContactPage lang="uk" />;
}
