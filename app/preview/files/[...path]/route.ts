import type { NextRequest } from "next/server";
import { fetchPreviewFile, getPreviewAccess } from "@/lib/preview";

const notFound = () => new Response("Not Found", { status: 404, headers: { "Cache-Control": "no-store" } });

/** Картинки й відео чернетки з GitHub: лише для того, хто ввійшов в адмінку. */
export async function GET(request: NextRequest) {
  const access = await getPreviewAccess();
  if ("problem" in access) return notFound();

  const file = await fetchPreviewFile(request.nextUrl.pathname, access.token, request.headers.get("range"));
  if (!file?.response.ok) return notFound();

  const headers = new Headers({
    "Content-Type": file.type,
    // Адреса містить коміт, тож файл за нею не змінюється. `private`: лише в браузері, не на CDN.
    "Cache-Control": "private, max-age=3600",
    "Accept-Ranges": "bytes",
    // SVG, відкритий окремою вкладкою, — це документ: скрипти в ньому не виконуються.
    ...(file.type === "image/svg+xml" ? { "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; sandbox" } : {}),
  });
  const contentRange = file.response.headers.get("content-range");
  if (contentRange) headers.set("Content-Range", contentRange);
  return new Response(file.response.body, { status: file.response.status, headers });
}
