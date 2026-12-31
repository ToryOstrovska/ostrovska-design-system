import { connection } from "next/server";
import { removeOld } from "@/lib/leaderboard/server";

/**
 * Раз на день за розкладом (vercel.json): прибирає записи, яким 12 місяців, і цим звертається до бази, щоб безкоштовну
 * не видалили за бездіяльність. Секрету немає навмисно: виклик збоку лише прибере те саме застаріле.
 */
export async function GET() {
  await connection();
  const result = await removeOld();
  return Response.json(result ?? { status: "off" }, { status: result ? 200 : 503, headers: { "Cache-Control": "no-store" } });
}
