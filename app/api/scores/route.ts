import { connection } from "next/server";
import { readBoard, saveScore } from "@/lib/leaderboard/server";
import type { SaveResult } from "@/lib/leaderboard/types";

const headers = { "Cache-Control": "no-store" };

/** Рейтинг гри: 100 найкращих, кількість забігів і результатів. */
export async function GET() {
  await connection();
  const board = await readBoard();
  return board ? Response.json(board, { headers }) : Response.json({ status: "off" }, { status: 503, headers });
}

const codes: Partial<Record<SaveResult["status"], number>> = { invalid: 400, tooMany: 429, off: 503 };

/** Запис результату. Усі перевірки – lib/leaderboard/server.ts. */
export async function POST(request: Request) {
  const result = await saveScore(request);
  return Response.json(result, { status: codes[result.status] ?? 200, headers });
}
