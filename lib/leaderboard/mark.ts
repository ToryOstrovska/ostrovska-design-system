import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { MARK_HOURS } from "./types";

/*
  Мітка старту: коли почався забіг, з підписом сервера. Підробити її без токена бази не можна, у браузері вона лежить
  лише в памʼяті сторінки. Окремого секрету немає: підписи виведено з серверного токена. Лише для сервера.
*/

/** Без бази – випадковий секрет на життя процесу. */
const shared = globalThis as typeof globalThis & { __playSecret?: string };
const secret = () => process.env.KV_REST_API_TOKEN || (shared.__playSecret ??= randomBytes(32).toString("hex"));

/** `purpose` розводить підписи: мітку не можна видати за хеш адреси. */
const sign = (purpose: "mark" | "ip", value: string) => createHmac("sha256", secret()).update(`play:${purpose}:${value}`).digest("base64url");

/** Скільки секунд запасу на дорогу мітки з сервера. */
const TOLERANCE_MS = 3000;

export function createMark(now = Date.now()) {
  const body = `${now}.${randomBytes(12).toString("base64url")}`;
  return `${body}.${sign("mark", body)}`;
}

/** Одноразовий код мітки або `null`: підроблена, стара чи від старту минуло менше, ніж триває забіг. */
export function readMark(mark: unknown, runTime: number, now = Date.now()) {
  if (typeof mark !== "string" || mark.length > 120) return null;
  const [issued, nonce, signature, ...rest] = mark.split(".");
  if (!signature || rest.length) return null;
  const expected = Buffer.from(sign("mark", `${issued}.${nonce}`));
  const given = Buffer.from(signature);
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return null;
  const age = now - Number(issued);
  return age <= MARK_HOURS * 3_600_000 && age + TOLERANCE_MS >= runTime ? nonce : null;
}

/** Адреса відвідувача лише у вигляді хешу. Саму адресу ніде не пишемо, у журнал теж. */
export function visitorHash(request: Request) {
  const ip = request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "";
  return sign("ip", ip);
}
