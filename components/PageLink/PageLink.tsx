"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { useHref } from "@/i18n/client";

/** `next/link` на сторінку сайту мовою поточної сторінки: `href` — українська адреса (`useHref`). У вигляді кнопки — `Button`. */
export function PageLink({ href, ...rest }: Omit<ComponentProps<typeof Link>, "href"> & { href: string }) {
  return <Link {...rest} href={useHref()(href)} />;
}
