"use client";

import { Button } from "@/components/Button/Button";
import { useText } from "@/i18n/client";
import { formatTime } from "./draw";
import type { GameResult } from "./engine";
import { GameWindow } from "./GameWindow";
import { SpriteIcon } from "./SpriteIcon";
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

export interface EndWindowProps {
  /** `null` – гра ще триває, вікна немає. */
  result: GameResult | null;
  onAgain: () => void;
  onClose: () => void;
}

/** «Кінець гри»: монетки, час, кролики. Нік і рейтинг – пізніше (тексти вже в i18n/<мова>/play.ts). */
export function EndWindow({ result, onAgain, onClose }: EndWindowProps) {
  const text = useText("play");
  const { close } = useText("common");
  const { coins, time, rabbits, lives } = result ?? { coins: 0, time: 0, rabbits: 0, lives: 0 };
  return (
    <GameWindow
      open={result !== null}
      title={coins >= HARD ? text.overGreat : lives > 0 ? text.ended : text.over}
      closeLabel={close}
      onClose={onClose}
      onEscape={onClose}
      actions={
        <>
          <Button onClick={onAgain}>{text.again}</Button>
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
      <p className="text-body text-pretty text-ink-muted tabular-nums">{coins ? text.runTime(formatTime(time), rabbits) : text.noCoins}</p>
    </GameWindow>
  );
}
