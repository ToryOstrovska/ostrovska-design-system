"use client";

import { usePathname } from "next/navigation";
import { splitLocale } from "@/lib/i18n";
import { BackToTop } from "./BackToTop";

/** «↑» для всіх сторінок сайту. Кейс і його превʼю ставлять свою кнопку самі (`CaseView`): там вона ще й «Зміст». */
export function SiteBackToTop() {
  const pathname = usePathname();
  return /^\/(preview\/)?work\/./.test(splitLocale(pathname ?? "").path) ? null : <BackToTop key={pathname} />;
}
