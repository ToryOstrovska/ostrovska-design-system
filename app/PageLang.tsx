"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect } from "react";
import { pageLang } from "./page-lang";

/** Оновлює `<html lang>` після переходу між сторінками (app/page-lang.ts). */
export function PageLang() {
  const pathname = usePathname();
  useLayoutEffect(() => {
    document.documentElement.lang = pageLang(pathname);
  }, [pathname]);
  return null;
}
