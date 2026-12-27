import type { Metadata } from "next";
import { caseMetadata } from "@/lib/page-meta";
import { caseParams } from "@/lib/work-pages";
import { CasePage } from "@/src/components/sections/CasePage";

/** Сторінки готові зі збірки, а зайві адреси відсікає next.config.ts (`rewrites`): заглушка на час завантаження не потрібна. */
export const instant = false;

export const generateStaticParams = () => caseParams("automation", "de");

export async function generateMetadata({ params }: PageProps<"/de/automation/[slug]">): Promise<Metadata> {
  return caseMetadata("de", "automation", (await params).slug);
}

export default async function Page({ params }: PageProps<"/de/automation/[slug]">) {
  return <CasePage direction="automation" lang="de" slug={(await params).slug} />;
}
