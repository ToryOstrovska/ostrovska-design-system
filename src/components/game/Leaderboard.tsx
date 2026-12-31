import { useId, useRef, useState, type Ref } from "react";
import { flushSync } from "react-dom";
import { Button } from "@/components/Button/Button";
import { useText } from "@/i18n/client";
import type { Board, Score } from "@/lib/leaderboard/types";
import { SectionHeading } from "@/src/components/sections/Section";
import { formatTime } from "./draw";

/** Скільки рядків видно, доки не натиснуто «Показати більше». */
const TOP = 10;

export interface LeaderboardProps {
  board: Board | "loading" | "off";
  /** Щойно записаний результат: його рядок підсвічено. */
  mine: Score | null;
  /** Сюди веде кнопка «Рейтинг» з вікна «Кінець гри». */
  ref?: Ref<HTMLElement>;
}

/** «Рейтинг» на /play: десять найкращих, «Показати більше» – до ста. Ніки – завжди текст, не HTML. */
export function Leaderboard({ board, mine, ref }: LeaderboardProps) {
  const text = useText("play");
  const titleId = useId();
  const listRef = useRef<HTMLOListElement>(null);
  const toggleRef = useRef<HTMLDivElement>(null);
  /** Вибір людини діє до її наступного запису: тоді список сам відкриється, якщо рядок нижче десятого. */
  const [choice, setChoice] = useState<{ open: boolean; mine: Score | null } | null>(null);

  const rows = typeof board === "string" ? [] : board.rows;
  const own = mine ? rows.findIndex(({ nick, coins, time }) => nick === mine.nick && coins === mine.coins && time === mine.time) : -1;
  const open = choice && choice.mine === mine ? choice.open : own >= TOP;

  function toggle() {
    flushSync(() => setChoice({ open: !open, mine }));
    // Розгорнули – фокус на перший новий рядок, згорнули – кнопка лишається на екрані.
    if (!open) (listRef.current?.children[TOP] as HTMLElement | undefined)?.focus();
    else toggleRef.current?.scrollIntoView({ block: "nearest" });
  }

  return (
    <section
      ref={ref}
      aria-labelledby={titleId}
      tabIndex={-1}
      className="flex w-full max-w-form flex-col gap-4 rounded-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
    >
      <SectionHeading id={titleId}>{text.board}</SectionHeading>
      {typeof board === "string" ? (
        <p role="status" className="text-body text-ink-muted">
          {board === "loading" ? text.boardLoading : text.boardOff}
        </p>
      ) : (
        <>
          {rows.length === 0 ? (
            <p className="text-body text-ink-muted">{text.boardEmpty}</p>
          ) : (
            <ol ref={listRef} role="list" className="rounded-card border border-line bg-surface p-2 text-body text-ink md:p-3">
              {rows.slice(0, open ? undefined : TOP).map(({ nick, coins, time }, index) => (
                <li
                  key={index}
                  tabIndex={-1}
                  aria-current={index === own || undefined}
                  className="flex items-center gap-3 rounded-field px-2 py-2 tabular-nums focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent aria-[current]:bg-ink aria-[current]:font-semibold aria-[current]:text-canvas md:px-3"
                >
                  <span className="w-8 shrink-0 font-semibold">{index + 1}</span>
                  <span className="min-w-0 flex-1 wrap-anywhere">
                    <bdi>{nick}</bdi>
                  </span>
                  <span className="shrink-0 text-right">{text.coins(coins)}</span>
                  <span className="w-12 shrink-0 text-right">{formatTime(time / 1000)}</span>
                </li>
              ))}
            </ol>
          )}
          {rows.length > TOP && (
            <div ref={toggleRef}>
              <Button variant="secondary" onClick={toggle}>
                {open ? text.less : text.more}
              </Button>
            </div>
          )}
          <p className="text-small text-ink-muted tabular-nums">{text.stats(board.runs, board.results)}</p>
        </>
      )}
    </section>
  );
}
