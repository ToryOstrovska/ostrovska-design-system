import type { Metadata } from "next";
import { uiText } from "@/lib/ui-text";
import { CasePreview } from "@/src/components/sections/CasePreview";

export const metadata: Metadata = {
  title: uiText.preview.title,
  robots: { index: false, follow: false },
};

/** Уся сторінка залежить від входу, тож готової частини в неї немає. */
export const instant = false;

/** У режимі превʼю сюди веде адреса /automation/<slug>: правило з cookie в next.config.ts. */
export default async function Page({ params }: PageProps<"/preview/automation/[slug]">) {
  return <CasePreview direction="automation" slug={(await params).slug} />;
}
