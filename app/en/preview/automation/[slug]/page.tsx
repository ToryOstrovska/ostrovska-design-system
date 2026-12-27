import type { Metadata } from "next";
import { previewText } from "@/lib/preview-text";
import { CasePreview } from "@/src/components/sections/CasePreview";

export const metadata: Metadata = {
  title: previewText.title,
  robots: { index: false, follow: false },
};

/** Уся сторінка залежить від входу, тож готової частини в неї немає. */
export const instant = false;

/** У режимі превʼю сюди веде адреса /en/automation/<slug>: правило з cookie в next.config.ts. */
export default async function Page({ params }: PageProps<"/en/preview/automation/[slug]">) {
  return <CasePreview direction="automation" lang="en" slug={(await params).slug} />;
}
