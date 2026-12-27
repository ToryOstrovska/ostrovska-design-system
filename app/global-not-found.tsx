import type { Metadata } from "next";
import { Suspense } from "react";
import { pageMetadata } from "@/lib/seo";
import { NotFoundPage } from "@/src/components/sections/NotFoundPage";
import { RootDocument, rootMetadata } from "./RootDocument";
import { SiteShell } from "./SiteShell";

export const metadata: Metadata = {
  ...rootMetadata,
  ...pageMetadata({
    title: "Сторінку не знайдено – Вікторія Островська",
    description: "Такої сторінки немає або вона переїхала.",
  }),
};

/** 404 для будь-якої неіснуючої адреси, з власною основою: кореневих layout кілька. noindex Next додає сам. */
export default function GlobalNotFound() {
  return (
    <RootDocument lang="uk">
      {/* usePathname шапки: адреси на час збірки ще немає. */}
      <Suspense>
        <SiteShell>
          <NotFoundPage />
        </SiteShell>
      </Suspense>
    </RootDocument>
  );
}
