"use client";

import type { ReactNode } from "react";
import type { SitePages } from "@/lib/i18n";
import { SiteTexts } from "../client";
import { uk } from ".";

export function UkTexts({ pages, children }: { pages: SitePages; children: ReactNode }) {
  return (
    <SiteTexts lang="uk" texts={uk} pages={pages}>
      {children}
    </SiteTexts>
  );
}
