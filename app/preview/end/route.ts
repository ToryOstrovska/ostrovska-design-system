import { cookies } from "next/headers";
import { branchCookie } from "@/lib/preview";

/** «Вийти з превʼю». POST, щоб браузер не вийшов сам, підвантажуючи посилання наперед. */
export async function POST() {
  (await cookies()).delete({ name: branchCookie, path: "/" });
  return new Response(null, { status: 303, headers: { Location: "/work", "Cache-Control": "no-store" } });
}
