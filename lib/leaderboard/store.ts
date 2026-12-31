import { Redis } from "@upstash/redis";
import { KEPT, MARK_HOURS, type Score } from "./types";

/*
  Де лежить рейтинг. На живому сайті – Upstash Redis (KV_REST_API_URL, KV_REST_API_TOKEN у Vercel, лише Production),
  локально й у preview без ключів – памʼять процесу. Лише для сервера.

  Ключі в базі:
    play:board         – відсортований набір, один запис – ["нік", монети, час у мс, "2027-01-04T17:05:09Z"]
    play:runs          – лічильник забігів
    play:mark:<код>    – використана мітка старту: відбиток результату й коли його записано, 3 години
    play:ip:<хеш>      – скільки записів з однієї адреси, 1 година
*/
const BOARD = "play:board";
const RUNS = "play:runs";
const markKey = (nonce: string) => `play:mark:${nonce}`;
const ipKey = (hash: string) => `play:ip:${hash}`;

const MARK_SECONDS = MARK_HOURS * 3600;
const IP_SECONDS = 3600;
/** Не менше: у спільному Wi-Fi (презентація, клас) кілька людей мають одну адресу. */
const SAVES_PER_HOUR = 20;

/** Запис рейтингу: рівно те, що назване в /datenschutz, розділ 8. */
export interface Entry extends Score {
  /**
   * Коли записано, за UTC: `2027-01-04T17:05:09Z`. За цим часом Торі впізнає запис, який просять видалити.
   * Лише в базі: ні сторінка, ні відповіді сервера його не показують.
   */
  at: string;
}

const encode = ({ nick, coins, time, at }: Entry) => JSON.stringify([nick, coins, time, at]);
/** Початок запису до часу: повторний запит із тим самим результатом може прийти вже наступної секунди. */
const encodeResult = ({ nick, coins, time }: Entry) => `${JSON.stringify([nick, coins, time]).slice(0, -1)},`;
function decode(member: string): Entry {
  const [nick, coins, time, at] = JSON.parse(member);
  return { nick, coins, time, at };
}

/** Порядок: більше монет, за рівних – менше часу. Час завжди менший за 2 × 10⁷ мс (`isPossible`), тож монет не переважить. */
export const weight = ({ coins, time }: Pick<Score, "coins" | "time">) => coins * 20_000_000 - time;

export type StoredResult = { status: "saved"; place: number } | { status: "low" | "tooMany" | "invalid" };

export interface Store {
  /** Увесь рейтинг від першого місця й лічильник забігів. */
  read(): Promise<{ entries: Entry[]; runs: number }>;
  countRun(): Promise<void>;
  save(entry: Entry, nonce: string, ipHash: string): Promise<StoredResult>;
  remove(entries: Entry[]): Promise<void>;
}

/*
  Запис однією дією: перевірка мітки й ліміту, додавання, обрізання до 500. Подвійне натискання чи два запити разом
  дають один запис: повторний запит із тим самим результатом лише повертає місце.
*/
const SAVE_SCRIPT = `
local board, mark, ip = KEYS[1], KEYS[2], KEYS[3]
local score, result, at = ARGV[1], ARGV[2], ARGV[3]
local kept, limit = tonumber(ARGV[4]), tonumber(ARGV[5])
local print = redis.sha1hex(result)
local function member(when) return result .. '"' .. when .. '"]' end
local used = redis.call('GET', mark)
if used then
  local rank = string.sub(used, 1, 40) == print and redis.call('ZREVRANK', board, member(string.sub(used, 41)))
  return rank and rank + 1 or -1
end
if tonumber(redis.call('GET', ip) or '0') >= limit then return -2 end
if redis.call('ZCARD', board) >= kept then
  local last = redis.call('ZRANGE', board, 0, 0, 'WITHSCORES')
  if tonumber(score) <= tonumber(last[2]) then return 0 end
end
redis.call('ZADD', board, score, member(at))
redis.call('ZREMRANGEBYRANK', board, 0, -kept - 1)
redis.call('SET', mark, print .. at, 'EX', ARGV[6])
if redis.call('INCR', ip) == 1 then redis.call('EXPIRE', ip, ARGV[7]) end
return redis.call('ZREVRANK', board, member(at)) + 1
`;

function redisStore(): Store {
  const redis = Redis.fromEnv({
    automaticDeserialization: false,
    enableTelemetry: false,
    retry: false,
    // Функція, а не готовий сигнал: інакше бібліотека видала б обрив за порожню відповідь.
    signal: () => AbortSignal.timeout(4000),
  });
  return {
    async read() {
      const [members, runs] = await redis.pipeline().zrange<string[]>(BOARD, 0, -1, { rev: true }).get<string>(RUNS).exec();
      return { entries: members.map(decode), runs: Number(runs ?? 0) };
    },
    async countRun() {
      await redis.incr(RUNS);
    },
    async save(entry, nonce, ipHash) {
      const place = Number(
        await redis.eval(
          SAVE_SCRIPT,
          [BOARD, markKey(nonce), ipKey(ipHash)],
          [weight(entry), encodeResult(entry), entry.at, KEPT, SAVES_PER_HOUR, MARK_SECONDS, IP_SECONDS].map(String),
        ),
      );
      if (place > 0) return { status: "saved", place };
      return { status: place === 0 ? "low" : place === -2 ? "tooMany" : "invalid" };
    },
    async remove(entries) {
      if (entries.length) await redis.zrem(BOARD, ...entries.map(encode));
    },
  };
}

/** Те саме в памʼяті процесу: зникає, щойно сервер зупинено. */
export function memoryStore(): Store {
  let entries: Entry[] = [];
  let runs = 0;
  const marks = new Map<string, Entry>();
  const visitors = new Map<string, { count: number; until: number }>();
  const placeOf = (member: string) => entries.findIndex((entry) => encode(entry) === member) + 1;
  return {
    async read() {
      return { entries: [...entries], runs };
    },
    async countRun() {
      runs++;
    },
    async save(entry, nonce, ipHash) {
      const used = marks.get(nonce);
      if (used) {
        const place = encodeResult(used) === encodeResult(entry) ? placeOf(encode(used)) : 0;
        return place ? { status: "saved", place } : { status: "invalid" };
      }
      const now = Date.now();
      const visitor = visitors.get(ipHash);
      const count = visitor && visitor.until > now ? visitor.count : 0;
      if (count >= SAVES_PER_HOUR) return { status: "tooMany" };
      if (entries.length >= KEPT && weight(entry) <= weight(entries[entries.length - 1])) return { status: "low" };
      entries = [...entries, entry].sort((a, b) => weight(b) - weight(a)).slice(0, KEPT);
      marks.set(nonce, entry);
      visitors.set(ipHash, { count: count + 1, until: count && visitor ? visitor.until : now + IP_SECONDS * 1000 });
      return { status: "saved", place: placeOf(encode(entry)) };
    },
    async remove(old) {
      const gone = new Set(old.map(encode));
      entries = entries.filter((entry) => !gone.has(encode(entry)));
    },
  };
}

/** У розробці Next перезавантажує модулі: памʼять тримаємо поза ними, інакше рейтинг зникав би після кожної правки. */
const shared = globalThis as typeof globalThis & { __playStore?: Store };

/** `null` – живий сайт без ключів: рейтинг недоступний, гра працює. */
export function getStore(): Store | null {
  if (shared.__playStore) return shared.__playStore;
  if (process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN) return (shared.__playStore = redisStore());
  if (process.env.VERCEL_ENV === "production") return null;
  console.warn("[scores] ключів бази немає: рейтинг у тимчасовій памʼяті процесу, після зупинки сервера зникне");
  return (shared.__playStore = memoryStore());
}
