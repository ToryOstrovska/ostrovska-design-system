"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/Button/Button";
import { useText } from "@/i18n/client";
import { formatTime } from "./draw";
import type { GameResult } from "./engine";
import { GameWindow } from "./GameWindow";
import { NickForm } from "./NickForm";
import { SpriteIcon } from "./SpriteIcon";
import type { Leaderboard } from "./useLeaderboard";
import { HARD } from "./world";

export interface PauseWindowProps {
  open: boolean;
  onResume: () => void;
  onQuit: () => void;
}

/** «Пауза»: «Далі», Escape чи дотик поза панеллю – бігти далі, хрестик – завершити гру. */
export function PauseWindow({ open, onResume, onQuit }: PauseWindowProps) {
  const text = useText("play");
  return (
    <GameWindow
      open={open}
      title={text.pause}
      closeLabel={text.quit}
      onClose={onQuit}
      onEscape={onResume}
      onOutside={onResume}
      actions={
        <>
          <Button onClick={onResume}>{text.resume}</Button>
          <Button variant="secondary" onClick={onQuit}>
            {text.quit}
          </Button>
        </>
      }
    >
      <p className="text-body text-pretty text-ink-muted">{text.pauseText}</p>
    </GameWindow>
  );
}

export interface LearnedWindowProps {
  open: boolean;
  onRun: () => void;
  /** «Ще раз навчання». */
  onAgain: () => void;
  /** Хрестик і Escape: до «Готові бігти?». */
  onClose: () => void;
}

/** «Готово, ви все вмієте!»: кінець навчання. */
export function LearnedWindow({ open, onRun, onAgain, onClose }: LearnedWindowProps) {
  const text = useText("play");
  const { close } = useText("common");
  return (
    <GameWindow
      open={open}
      title={text.tDone}
      closeLabel={close}
      onClose={onClose}
      onEscape={onClose}
      actions={
        <>
          <Button onClick={onRun}>{text.run}</Button>
          <Button variant="secondary" onClick={onAgain}>
            {text.tAgain}
          </Button>
        </>
      }
    >
      <p className="text-body text-pretty text-ink-muted">{text.tDoneText}</p>
    </GameWindow>
  );
}

export interface EndWindowProps {
  /** `null` – гра ще триває, вікна немає. */
  result: GameResult | null;
  leaderboard: Pick<Leaderboard, "runOff" | "mine" | "save">;
  onAgain: () => void;
  /** До рейтингу під грою. */
  onBoard: () => void;
  onClose: () => void;
}

/** «Кінець гри»: монетки, час, кролики й нік для рейтингу. Без жодної монетки чи без звʼязку з базою поля немає. */
export function EndWindow({ result, leaderboard, onAgain, onBoard, onClose }: EndWindowProps) {
  const text = useText("play");
  const { close } = useText("common");
  /** Що сталося із записом саме цього забігу. `place: null` – до рейтингу не вистачило монет. */
  const [saved, setSaved] = useState<{ result: GameResult; place: number | null } | null>(null);
  const messageRef = useRef<HTMLParagraphElement>(null);
  const { coins, time, rabbits, lives } = result ?? { coins: 0, time: 0, rabbits: 0, lives: 0 };
  const done = saved && saved.result === result ? saved : null;
  const { runOff, mine, save } = leaderboard;
  const form = result !== null && coins > 0 && !runOff && !done;
  const timeText = formatTime(time);

  // Форми з кнопкою вже немає: фокус переходить на відповідь.
  useEffect(() => {
    if (saved) messageRef.current?.focus();
  }, [saved]);

  return (
    <GameWindow
      open={result !== null}
      title={coins >= HARD ? text.overGreat : lives > 0 ? text.ended : text.over}
      closeLabel={form ? text.close : close}
      onClose={onClose}
      onEscape={onClose}
      actions={
        <>
          <Button variant={form ? "secondary" : "primary"} onClick={onAgain}>
            {text.again}
          </Button>
          <Button variant="secondary" onClick={onBoard}>
            {text.board}
          </Button>
          <Button variant="secondary" href="/">
            {text.home}
          </Button>
        </>
      }
    >
      <p className="flex items-center gap-2 text-heading font-bold tabular-nums">
        <SpriteIcon name="coinA" />
        {text.coins(coins)}
      </p>
      <p className="text-body text-pretty text-ink-muted tabular-nums">
        {!coins ? text.noCoins : form ? text.result(timeText, rabbits) : text.runTime(timeText, rabbits)}
      </p>
      {form && (
        <NickForm
          initialNick={mine?.nick ?? ""}
          onSave={(nick, confirmed) => save({ nick, coins, time: Math.round(time * 1000) }, confirmed)}
          onDone={(place) => setSaved({ result, place })}
        />
      )}
      {coins > 0 && runOff && !done && <p className="text-body text-pretty">{text.boardOff}</p>}
      {done && (
        <p
          ref={messageRef}
          role="status"
          tabIndex={-1}
          className="rounded-field px-2 text-body font-semibold text-pretty focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {done.place ? text.saved(done.place) : text.savedLow}
        </p>
      )}
    </GameWindow>
  );
}
