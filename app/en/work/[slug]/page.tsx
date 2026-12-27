import type { Metadata } from "next";
import { caseMetadata } from "@/lib/page-meta";
import { caseParams } from "@/lib/work-pages";
import { CasePage } from "@/src/components/sections/CasePage";

/** Сторінки готові зі збірки, а зайві адреси відсікає next.config.ts (`rewrites`): заглушка на час завантаження не потрібна. */
export const instant = false;

export const generateStaticParams = () => caseParams("design", "en");

export async function generateMetadata({ params }: PageProps<"/en/work/[slug]">): Promise<Metadata> {
  return caseMetadata("en", "design", (await params).slug);
}

export default async function Page({ params }: PageProps<"/en/work/[slug]">) {
  return <CasePage direction="design" lang="en" slug={(await params).slug} />;
}
