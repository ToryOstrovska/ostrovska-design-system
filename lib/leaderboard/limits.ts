import { MARK_HOURS } from "./types";

/*
  Скільки монет узагалі можливо набрати за час забігу. Числа – з правил рушія (src/components/game/world.ts):
  змінюєш там відстань між перешкодами, найбільшу швидкість, кількість монет чи частоту кроликів – онови й тут.
*/

/** `spawn`: відстань між перешкодами – щонайменше speed × 0,85 + 80, найбільша швидкість 340. Тобто не частіше, ніж раз на 1,085 с. */
const MIN_SPAWN_SECONDS = 0.85 + 80 / 340;
/** До трьох монет за перешкодою й одна над нею. */
const COINS_PER_SPAWN = 4;
/** `rabbitAt`: перший кролик – не раніше 22-ї секунди, наступний – щонайменше через 25 с після впійманого. */
const FIRST_RABBIT = 22;
const NEXT_RABBIT = 25;
const COINS_PER_RABBIT = 50;
/** Запас, щоб чесний результат не відхилити ніколи. */
const RESERVE = 1.1;

export function maxCoins(seconds: number) {
  const spawns = 1 + Math.floor(seconds / MIN_SPAWN_SECONDS);
  const rabbits = seconds < FIRST_RABBIT ? 0 : 1 + Math.floor((seconds - FIRST_RABBIT) / NEXT_RABBIT);
  return Math.ceil((spawns * COINS_PER_SPAWN + rabbits * COINS_PER_RABBIT) * RESERVE);
}

/** Чи можливий такий рахунок. `time` – мілісекунди. Без жодної монети в рейтинг не записуємо. */
export const isPossible = (coins: unknown, time: unknown) =>
  Number.isSafeInteger(coins) &&
  Number.isSafeInteger(time) &&
  (coins as number) >= 1 &&
  (time as number) > 0 &&
  (time as number) <= MARK_HOURS * 3_600_000 &&
  (coins as number) <= maxCoins((time as number) / 1000);
