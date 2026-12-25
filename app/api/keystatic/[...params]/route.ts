import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../keystatic.config";

const handler = makeRouteHandler({ config });

/**
 * У режимі storage: local Keystatic не перевіряє вхід, тому в продакшені API відповідає 404:
 * інакше будь-хто читав би кейси (і чернетки) та список файлів. Працює лише з `npm run dev`.
 */
const closed = async () => new Response("Not Found", { status: 404 });
const isProduction = process.env.NODE_ENV === "production";

export const GET = isProduction ? closed : handler.GET;
export const POST = isProduction ? closed : handler.POST;
