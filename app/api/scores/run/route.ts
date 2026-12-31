import { startRun } from "@/lib/leaderboard/server";

/** Старт забігу: +1 до лічильника й підписана мітка часу. */
export async function POST() {
  const run = await startRun();
  return Response.json(run ?? { status: "off" }, { status: run ? 200 : 503, headers: { "Cache-Control": "no-store" } });
}
