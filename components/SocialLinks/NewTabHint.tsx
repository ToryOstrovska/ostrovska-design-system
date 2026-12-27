"use client";

import { useText } from "@/i18n/client";

/** Підказка для скрінрідера в посиланнях із `target="_blank"`. */
export function NewTabHint() {
  return <span className="sr-only">{useText("common").newTab}</span>;
}
