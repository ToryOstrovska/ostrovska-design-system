import { connectRedis, hasRedis } from "./redis";

/*
  Денна межа листів, одна на обидві форми (заявка, відгук). Лише для сервера.
  У базі один ключ на дату за Берліном – forms:2027-01-04 – і в ньому лише число: без IP, імен, пошт і тексту.
*/

const MAILS_PER_DAY = 40;
const KEEP_SECONDS = 2 * 24 * 3600;

/** `2027-01-04` */
const today = () => new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Berlin" }).format(new Date());

/**
 * Рахує ще один лист і каже, чи він уміщується в межу. Ключів немає або база не відповіла – `true`:
 * краще зайвий лист, ніж загублена заявка.
 */
export async function takeDailyMail(tag: string): Promise<boolean> {
  if (!hasRedis()) return true;
  try {
    const key = `forms:${today()}`;
    const [count] = await connectRedis().multi().incr(key).expire(key, KEEP_SECONDS).exec();
    return !(Number(count) > MAILS_PER_DAY);
  } catch (cause) {
    console.error(`[${tag}] денна межа не діє: база не відповіла (${cause instanceof Error ? cause.name : "невідома помилка"})`);
    return true;
  }
}
