import type { Metadata } from "next";
import { Suspense } from "react";
import { NotFoundTexts } from "@/i18n/not-found-texts";
import { common } from "@/i18n/uk/common";
import { pageMetadata } from "@/lib/seo";
import { getSitePages } from "@/lib/work-pages";
import { NotFoundPage } from "@/src/components/sections/NotFoundPage";
import { RootDocument, rootMetadata } from "./RootDocument";
import { Shell } from "./SiteShell";

export const metadata: Metadata = {
  ...rootMetadata,
  ...pageMetadata(common.notFound.meta),
};

/** 404 для будь-якої неіснуючої адреси, з власною основою: кореневих layout кілька. noindex Next додає сам. */
export default async function GlobalNotFound() {
  const pages = await getSitePages();
  return (
    <RootDocument lang="uk">
      {/* usePathname шапки: адреси на час збірки ще немає. */}
      <Suspense>
        <NotFoundTexts pages={pages}>
          <Shell>
            <NotFoundPage />
          </Shell>
        </NotFoundTexts>
      </Suspense>
    </RootDocument>
  );
}
