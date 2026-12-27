"use client";

import type { ReactNode } from "react";
import type { SitePages } from "@/lib/i18n";
import { SiteTexts } from "../client";
import { de } from ".";

export function DeTexts({ pages, children }: { pages: SitePages; children: ReactNode }) {
  return (
    <SiteTexts lang="de" texts={de} pages={pages}>
      {children}
    </SiteTexts>
  );
}
