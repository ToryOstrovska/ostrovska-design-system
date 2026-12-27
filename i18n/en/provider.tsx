"use client";

import type { ReactNode } from "react";
import type { SitePages } from "@/lib/i18n";
import { SiteTexts } from "../client";
import { en } from ".";

export function EnTexts({ pages, children }: { pages: SitePages; children: ReactNode }) {
  return (
    <SiteTexts lang="en" texts={en} pages={pages}>
      {children}
    </SiteTexts>
  );
}
