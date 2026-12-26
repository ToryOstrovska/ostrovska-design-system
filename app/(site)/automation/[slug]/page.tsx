import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { caseParams, getCaseMeta } from "@/lib/work-pages";
import { CasePage } from "@/src/components/sections/CasePage";

/** Сторінки готові зі збірки, а зайві адреси відсікає next.config.ts (`rewrites`): заглушка на час завантаження не потрібна. */
export const instant = false;

export const generateStaticParams = () => caseParams("automation");

export async function generateMetadata({ params }: PageProps<"/automation/[slug]">): Promise<Metadata> {
  const meta = await getCaseMeta("automation", (await params).slug);
  return meta ? pageMetadata(meta) : {};
}

export default async function Page({ params }: PageProps<"/automation/[slug]">) {
  return <CasePage direction="automation" slug={(await params).slug} />;
}
