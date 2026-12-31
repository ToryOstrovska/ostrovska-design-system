import type { ReactNode } from "react";
import { useText } from "@/i18n/client";
import { SpriteIcon } from "./SpriteIcon";

const forest = ["foxA", "coinA", "mush", "rabA", "hen", "heart"] as const;
const later = ["trap", "wolfA"] as const;

const headingClass = "text-body font-semibold text-accent";

function Key({ children }: { children: ReactNode }) {
  return <kbd className="bg-ink px-2 font-sans text-small font-semibold text-canvas">{children}</kbd>;
}

function Creatures({ names }: { names: readonly ((typeof forest)[number] | (typeof later)[number])[] }) {
  const text = useText("play");
  return (
    <ul className="grid gap-3 lg:grid-cols-2 lg:gap-x-8">
      {names.map((name) => (
        <li key={name} className="flex items-center gap-3">
          <SpriteIcon name={name} />
          <span className="min-w-0">{text[name]}</span>
        </li>
      ))}
    </ul>
  );
}

/** Правила гри: керування, хто є в лісі, як рахується рейтинг. */
export function GameRules() {
  const text = useText("play");
  return (
    <div className="flex flex-col gap-3 text-body">
      <h3 className={headingClass}>{text.controls}</h3>
      <ul className="flex flex-wrap gap-x-6 gap-y-2">
        <li className="game-keyboard">
          <span className="whitespace-nowrap">
            <Key>{text.keySpace}</Key> <span aria-hidden="true">/</span> <span className="sr-only">{text.keyOr} </span>
            <Key>↑</Key>
          </span>{" "}
          {text.kJump}
        </li>
        <li className="game-keyboard">
          <Key>↓</Key> {text.kDown}
        </li>
        <li className="game-keyboard">
          <Key>P</Key> {text.kPause}
        </li>
        <li>{text.kTouch}</li>
      </ul>
      <h3 className={`mt-3 ${headingClass}`}>{text.who}</h3>
      <Creatures names={forest} />
      <h3 className={`mt-3 ${headingClass}`}>{text.after}</h3>
      <Creatures names={later} />
      <h3 className={`mt-3 ${headingClass}`}>{text.board}</h3>
      <p>{text.score}</p>
    </div>
  );
}
