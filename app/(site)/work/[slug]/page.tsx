import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { caseParams, getCaseMeta } from "@/lib/work-pages";
import { CasePage } from "@/src/components/sections/CasePage";

/** Сторінки готові зі збірки, а зайві адреси відсікає next.config.ts (`rewrites`): заглушка на час завантаження не потрібна. */
export const instant = false;

export const generateStaticParams = () => caseParams("design");

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const meta = await getCaseMeta("design", (await params).slug);
  return meta ? pageMetadata(meta) : {};
}

export default async function Page({ params }: PageProps<"/work/[slug]">) {
  return <CasePage direction="design" slug={(await params).slug} />;
}
