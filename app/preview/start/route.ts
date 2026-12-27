import { cookies } from "next/headers";
import type { NextRequest } from "next/server";
import { branchCookie, caseFromPath, getPreviewAccess } from "@/lib/preview";
import { localePath } from "@/lib/i18n";
import { previewText } from "@/lib/preview-text";

/** Кнопка превʼю в адмінці (`previewUrl` у keystatic.config.ts): `?branch=<гілка>&to=/work/<slug>`, для перекладу `/en/work/<slug>`. */
export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const branch = searchParams.get("branch");
  const target = caseFromPath(searchParams.get("to"));
  if (!branch || !target) {
    return new Response(previewText.badLink, { status: 400, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  }

  const access = await getPreviewAccess(branch);
  const store = await cookies();
  if ("problem" in access) {
    // Сторінка превʼю сама пояснить, що не так.
    store.delete({ name: branchCookie, path: "/" });
    return redirectTo(localePath(target.lang, `/preview/work/${target.slug}`));
  }
  store.set(branchCookie, branch, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 8 * 60 * 60, // стільки ж живе вхід в адмінку
  });
  return redirectTo(localePath(target.lang, `/work/${target.slug}`));
}

/** Відносна адреса: інший сайт сюди не потрапить. */
const redirectTo = (path: string) =>
  new Response(null, { status: 307, headers: { Location: path, "Cache-Control": "no-store" } });
