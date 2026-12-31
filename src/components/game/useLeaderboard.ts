import { useCallback, useEffect, useRef, useState } from "react";
import { cleanNick } from "@/lib/leaderboard/nick";
import type { Board, SaveRequest, SaveResult, Score } from "@/lib/leaderboard/types";

const API = "/api/scores";
const send = (path: string, init?: RequestInit) => fetch(API + path, { signal: AbortSignal.timeout(10_000), ...init });

/** `error` – сервер не відповів узагалі. */
export type SaveOutcome = SaveResult | { status: "error" };

export type Leaderboard = ReturnType<typeof useLeaderboard>;

/**
 * Рейтинг гри для /play: список, старт забігу й запис результату. Гра від нього не залежить: немає відповіді –
 * забіг іде далі, просто без запису. Мітка старту й нік живуть лише в памʼяті сторінки.
 */
export function useLeaderboard() {
  const [board, setBoard] = useState<Board | "loading" | "off">("loading");
  /** Для цього забігу сервер мітки не дав: записати результат не можна. */
  const [runOff, setRunOff] = useState(false);
  const [mine, setMine] = useState<Score | null>(null);
  const mark = useRef<Promise<string | null>>(Promise.resolve(null));

  const load = useCallback(async () => {
    try {
      const response = await send("");
      if (!response.ok) throw new Error();
      setBoard(await response.json());
    } catch {
      setBoard("off");
    }
  }, []);

  // Ефект повторюється й після повернення на сторінку: Next її ховає, а не видаляє.
  useEffect(() => {
    void (async () => load())();
  }, [load]);

  const startRun = useCallback(() => {
    setRunOff(false);
    const current = (async () => {
      try {
        const response = await send("/run", { method: "POST" });
        return response.ok ? ((await response.json()).mark as string) : null;
      } catch {
        return null;
      }
    })();
    mark.current = current;
    void current.then((value) => {
      if (!value && mark.current === current) setRunOff(true);
    });
  }, []);

  const save = useCallback(
    async (score: Score, confirmed: boolean): Promise<SaveOutcome> => {
      const value = await mark.current;
      if (!value) return { status: "off" };
      const own = { ...score, nick: cleanNick(score.nick) };
      try {
        const response = await send("", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...own, confirmed, mark: value } satisfies SaveRequest),
        });
        const result: SaveResult = await response.json();
        if (result.status === "saved") {
          setMine(own);
          void load();
        }
        return result;
      } catch {
        return { status: "error" };
      }
    },
    [load],
  );

  return { board, runOff, mine, load, startRun, save };
}
