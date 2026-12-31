import { hasBadWord } from "./bad-words";
import { isPossible } from "./limits";
import { createMark, readMark, visitorHash } from "./mark";
import { cleanNick, nickKey, nickProblem } from "./nick";
import { getStore, weight, type Store } from "./store";
import { KEPT, SHOWN, type Board, type SaveResult } from "./types";

/*
  Дії рейтингу для app/api/scores. База мовчить чи її немає – `null` або `off`: гра від цього не залежить.
*/

async function withStore<Result>(what: string, action: (store: Store) => Promise<Result>): Promise<Result | null> {
  try {
    const store = getStore();
    if (store) return await action(store);
    console.error(`[scores] ${what}: немає ключів бази`);
  } catch (cause) {
    // Лише назва помилки: у її тексті бібліотека повторює всю команду, тобто нік і хеш адреси.
    console.error(`[scores] ${what}: база не відповіла (${cause instanceof Error ? cause.name : "невідома помилка"})`);
  }
  return null;
}

export const readBoard = () =>
  withStore("рейтинг", async (store): Promise<Board> => {
    const { entries, runs } = await store.read();
    return { rows: entries.slice(0, SHOWN).map(({ nick, coins, time }) => ({ nick, coins, time })), runs, results: entries.length };
  });

export const startRun = () =>
  withStore("старт забігу", async (store) => {
    await store.countRun();
    return { mark: createMark() };
  });

/** `2027-01-04T17:05:09Z` */
const now = () => `${new Date().toISOString().slice(0, 19)}Z`;

export async function saveScore(request: Request): Promise<SaveResult> {
  // Інший сайт не може надіслати JSON без дозволу, якого ми не даємо.
  if (!request.headers.get("content-type")?.startsWith("application/json")) return { status: "invalid" };
  const body = await request.text();
  if (body.length > 1000) return { status: "invalid" };
  let data: Record<string, unknown>;
  try {
    data = Object(JSON.parse(body));
  } catch {
    return { status: "invalid" };
  }

  const { coins, time } = data;
  if (!isPossible(coins, time)) return { status: "invalid" };
  const score = { coins: coins as number, time: time as number };
  const nonce = readMark(data.mark, score.time);
  if (!nonce) return { status: "invalid" };

  const nick = cleanNick(data.nick);
  const problem = nickProblem(nick);
  if (problem) return { status: problem };
  if (hasBadWord(nick)) return { status: "bad" };

  const result = await withStore("запис", async (store): Promise<SaveResult> => {
    if (data.confirmed !== true) {
      const { entries } = await store.read();
      const fits = entries.length < KEPT || weight(score) > weight(entries[entries.length - 1]);
      if (fits && entries.some((entry) => nickKey(entry.nick) === nickKey(nick))) return { status: "taken" };
    }
    return store.save({ nick, ...score, at: now() }, nonce, visitorHash(request));
  });
  return result ?? { status: "off" };
}

/** Прибирає записи, яким 12 місяців. */
export const removeOld = () =>
  withStore("прибирання", async (store) => {
    const limit = new Date();
    limit.setUTCFullYear(limit.getUTCFullYear() - 1);
    const last = limit.toISOString().slice(0, 10);
    const { entries } = await store.read();
    const old = entries.filter(({ at }) => at.slice(0, 10) <= last);
    await store.remove(old);
    return { removed: old.length };
  });
