import { Redis } from "@upstash/redis";

/*
  Підключення до Upstash Redis, спільне для рейтингу гри (lib/leaderboard/store.ts) і денної межі листів (lib/form-limit.ts).
  Ключі KV_REST_API_URL і KV_REST_API_TOKEN є у Vercel, лише в Production. Лише для сервера.
*/

/** Чи є ключі бази. */
export const hasRedis = () => Boolean(process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN);

export const connectRedis = () =>
  Redis.fromEnv({
    automaticDeserialization: false,
    enableTelemetry: false,
    retry: false,
    // Функція, а не готовий сигнал: інакше бібліотека видала б обрив за порожню відповідь.
    signal: () => AbortSignal.timeout(4000),
  });
