import type { Metadata } from "next";
import { caseMetadata } from "@/lib/page-meta";
import { caseParams } from "@/lib/work-pages";
import { CasePage } from "@/src/components/sections/CasePage";

/** Сторінки готові зі збірки, а зайві адреси відсікає next.config.ts (`rewrites`): заглушка на час завантаження не потрібна. */
export const instant = false;

export const generateStaticParams = () => caseParams("automation", "uk");

export async function generateMetadata({ params }: PageProps<"/automation/[slug]">): Promise<Metadata> {
  return caseMetadata("uk", "automation", (await params).slug);
}

export default async function Page({ params }: PageProps<"/automation/[slug]">) {
  return <CasePage direction="automation" lang="uk" slug={(await params).slug} />;
}
